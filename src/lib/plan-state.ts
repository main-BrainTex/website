// Stato condiviso, solo nel browser, tra gli strumenti della versione completa (configuratore, calcolatore,
// simulatore, riepilogo). Dal 04/12/2026 il lavoro resta nella memoria del browser (localStorage) anche dopo la
// chiusura della scheda, e si può salvare in un file di progetto e riaprirlo più tardi, anche su un altro computer:
// niente server. Nessun dato esce dal browser finché il visitatore non invia il modulo o non consegna il file.

export interface PlanLine {
  label: string;
  value: string;
}

export interface PlanSection {
  title: string;
  lines: PlanLine[];
}

/** Sezioni del riepilogo, nell'ordine in cui compaiono. */
export const SECTION_KEYS = [
  'azienda',
  'progetto',
  'config',
  'features',
  'difetti',
  'sistemi',
  'it',
  'ambiente',
  'inputs',
  'results',
  'invest',
  'sal',
] as const;
export type SectionKey = (typeof SECTION_KEYS)[number];

/** Dati strutturati che uno strumento passa agli altri (es. fasi e stime per lo scenario del simulatore). */
export type Facts = Record<string, number | string | Record<string, number>>;

export type PlanState = Partial<Record<SectionKey, PlanSection>> & { facts?: Facts };

const PLAN_KEY = 'braintex-piano';
const FORMS_KEY = 'braintex-moduli';
const FILE_FORMAT = 'braintex-progetto';
const FILE_VERSION = 1;
const MAX_FILE = 2_000_000;

type SavedForms = Record<string, Record<string, string | boolean>>;

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // memoria non disponibile: gli strumenti funzionano lo stesso, ma solo dentro la pagina
  }
};

const state: PlanState = read<PlanState>(PLAN_KEY, {});
const listeners = new Set<(s: PlanState) => void>();

export function setPlan(part: PlanState) {
  const { facts, ...sections } = part;
  Object.assign(state, sections);
  if (facts) state.facts = { ...state.facts, ...facts };
  write(PLAN_KEY, state);
  listeners.forEach((f) => f(state));
}

export function onPlan(f: (s: PlanState) => void) {
  listeners.add(f);
  f(state);
}

export const planSections = (s: PlanState) =>
  SECTION_KEYS.map((k) => s[k]).filter((x): x is PlanSection => Boolean(x && x.lines.length));

const sectionText = (sec: PlanSection) => [sec.title, ...sec.lines.map((l) => `- ${l.label}: ${l.value}`)].join('\n');

/**
 * Il riepilogo come testo semplice, per il messaggio del modulo. Se supera `max` caratteri si tengono le sezioni
 * intere che ci stanno e si aggiunge `more` (che rimanda al file del progetto).
 */
export function planText(s: PlanState, disclaimer: string, max = Infinity, more = ''): string {
  const sections = planSections(s);
  if (!sections.length) return '';
  const parts: string[] = [];
  let used = disclaimer.length + more.length + 4;
  let cut = false;
  for (const sec of sections) {
    const text = sectionText(sec);
    if (used + text.length + 2 > max) {
      cut = true;
      continue;
    }
    parts.push(text);
    used += text.length + 2;
  }
  if (cut && more) parts.push(more);
  parts.push(disclaimer);
  return parts.join('\n\n');
}

/** Cancella scelte e campi compilati in tutti gli strumenti. */
export function clearPlan() {
  try {
    localStorage.removeItem(PLAN_KEY);
    localStorage.removeItem(FORMS_KEY);
  } catch {
    // niente da cancellare
  }
}

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
const isCheck = (el: Field): el is HTMLInputElement => el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio');
const fieldKey = (el: Field) => (isCheck(el) ? `c:${el.name}:${el.value}` : `v:${el.id || el.name}`);

/** I campi salvati di uno strumento, per chi deve ricreare righe aggiunte dal visitatore prima di `keepForm`. */
export const savedForm = (name: string): Record<string, string | boolean> => read<SavedForms>(FORMS_KEY, {})[name] ?? {};

/**
 * Ricorda i campi di un modulo: li ripristina subito e restituisce la funzione per salvarli, da chiamare a ogni
 * aggiornamento (anche quando il codice cambia i campi senza un evento, es. "Tutte / Nessuna" o righe aggiunte).
 */
export function keepForm(form: HTMLFormElement, name: string): () => void {
  const fields = () => [...form.querySelectorAll<Field>('input, select, textarea')].filter((el) => (el.id || el.name) && el.type !== 'file');
  const saved = savedForm(name);
  for (const el of fields()) {
    const v = saved[fieldKey(el)];
    if (v === undefined) continue;
    if (isCheck(el)) el.checked = v === true;
    else el.value = String(v);
  }
  return () => {
    const all = read<SavedForms>(FORMS_KEY, {});
    all[name] = Object.fromEntries(fields().map((el) => [fieldKey(el), isCheck(el) ? el.checked : el.value]));
    write(FORMS_KEY, all);
  };
}

/** Il nome del file del progetto: azienda (se c'è) e data. */
export function projectFileName(): string {
  const company = typeof state.facts?.azienda === 'string' ? state.facts.azienda : '';
  const slug = company
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const day = new Date().toISOString().slice(0, 10);
  return `braintex-progetto${slug ? `-${slug}` : ''}-${day}.json`;
}

/** Il progetto come file da scaricare: stato del riepilogo e campi compilati. */
export function projectBlob(): Blob {
  const data = {
    format: FILE_FORMAT,
    version: FILE_VERSION,
    saved: new Date().toISOString(),
    plan: state,
    forms: read<SavedForms>(FORMS_KEY, {}),
  };
  return new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
}

// Il file arriva da fuori: si ricostruisce campo per campo tenendo solo testi, numeri e valori sì/no.
const str = (v: unknown, max = 4000) => (typeof v === 'string' ? v.slice(0, max) : null);
const obj = (v: unknown): Record<string, unknown> | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null);

function cleanPlan(v: unknown): PlanState {
  const src = obj(v) ?? {};
  const out: PlanState = {};
  for (const k of SECTION_KEYS) {
    const sec = obj(src[k]);
    const title = str(sec?.title, 200);
    if (!sec || title === null || !Array.isArray(sec.lines)) continue;
    const lines = sec.lines
      .slice(0, 400)
      .map((l) => ({ label: str(obj(l)?.label, 400), value: str(obj(l)?.value, 4000) }))
      .filter((l): l is PlanLine => l.label !== null && l.value !== null);
    out[k] = { title, lines };
  }
  const facts = obj(src.facts);
  if (facts) {
    out.facts = {};
    for (const [k, f] of Object.entries(facts).slice(0, 200)) {
      if (typeof f === 'number' && Number.isFinite(f)) out.facts[k] = f;
      else if (typeof f === 'string') out.facts[k] = f.slice(0, 400);
      else if (obj(f)) {
        const nums = Object.entries(obj(f)!).filter(([, n]) => typeof n === 'number' && Number.isFinite(n)) as [string, number][];
        out.facts[k] = Object.fromEntries(nums.slice(0, 200));
      }
    }
  }
  return out;
}

function cleanForms(v: unknown): SavedForms {
  const out: SavedForms = {};
  for (const [name, fields] of Object.entries(obj(v) ?? {}).slice(0, 50)) {
    const f = obj(fields);
    if (!f) continue;
    out[name.slice(0, 60)] = Object.fromEntries(
      Object.entries(f)
        .slice(0, 3000)
        .filter(([, x]) => typeof x === 'string' || typeof x === 'boolean')
        .map(([k, x]) => [k.slice(0, 200), typeof x === 'string' ? x.slice(0, 4000) : x]),
    );
  }
  return out;
}

/** Apre un file di progetto: se è valido sostituisce il lavoro in memoria e restituisce la data di salvataggio. */
export async function openProject(file: File): Promise<{ saved: string } | null> {
  if (file.size > MAX_FILE) return null;
  let data: Record<string, unknown> | null;
  try {
    data = obj(JSON.parse(await file.text()));
  } catch {
    return null;
  }
  if (!data || data.format !== FILE_FORMAT || typeof data.version !== 'number' || data.version > FILE_VERSION) return null;
  write(PLAN_KEY, cleanPlan(data.plan));
  write(FORMS_KEY, cleanForms(data.forms));
  return { saved: str(data.saved, 40) ?? '' };
}
