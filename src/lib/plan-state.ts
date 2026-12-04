// Stato condiviso, solo nel browser, tra configuratore, scelta delle funzioni, calcolatore, scheda del reparto e
// riepilogo (versione completa). Dal 04/12/2026 gli strumenti stanno su pagine diverse: stato e campi compilati si
// tengono nella memoria della scheda del browser (sessionStorage), che si svuota chiudendola. Nessun dato esce dal
// browser finché il visitatore non decide di inviarlo dal modulo.

export interface PlanLine {
  label: string;
  value: string;
}

export interface PlanSection {
  title: string;
  lines: PlanLine[];
}

export interface PlanState {
  config?: PlanSection;
  features?: PlanSection;
  inputs?: PlanSection;
  results?: PlanSection;
  site?: PlanSection;
}

const PLAN_KEY = 'braintex-piano';
const FORMS_KEY = 'braintex-moduli';

const read = <T,>(key: string, fallback: T): T => {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? '') as T;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // memoria non disponibile: gli strumenti funzionano lo stesso, ma solo dentro la pagina
  }
};

const state: PlanState = read<PlanState>(PLAN_KEY, {});
const listeners = new Set<(s: PlanState) => void>();

export function setPlan(part: Partial<PlanState>) {
  Object.assign(state, part);
  write(PLAN_KEY, state);
  listeners.forEach((f) => f(state));
}

export function onPlan(f: (s: PlanState) => void) {
  listeners.add(f);
  f(state);
}

/** Sezioni del riepilogo nell'ordine del percorso: configuratore, funzioni, calcolatore, scheda del reparto. */
export const planSections = (s: PlanState) =>
  [s.config, s.features, s.inputs, s.results, s.site].filter((x): x is PlanSection => Boolean(x && x.lines.length));

/** Il riepilogo come testo semplice, per il messaggio del modulo. */
export const planText = (s: PlanState, disclaimer: string) =>
  planSections(s)
    .map((sec) => [sec.title, ...sec.lines.map((l) => `- ${l.label}: ${l.value}`)].join('\n'))
    .concat(planSections(s).length ? [disclaimer] : [])
    .join('\n\n');

/** Cancella scelte e campi compilati in tutti gli strumenti. */
export function clearPlan() {
  try {
    sessionStorage.removeItem(PLAN_KEY);
    sessionStorage.removeItem(FORMS_KEY);
  } catch {
    // niente da cancellare
  }
}

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
const fieldKey = (el: Field) =>
  el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio') ? `c:${el.name}:${el.value}` : `v:${el.id || el.name}`;

/**
 * Ricorda i campi di un modulo tra una pagina e l'altra: li ripristina subito e restituisce la funzione per salvarli,
 * da chiamare a ogni aggiornamento (anche quando il codice cambia i campi senza un evento, es. "Tutte / Nessuna").
 */
export function keepForm(form: HTMLFormElement, name: string): () => void {
  const fields = [...form.querySelectorAll<Field>('input, select, textarea')].filter((el) => el.id || el.name);
  const saved = read<Record<string, Record<string, string | boolean>>>(FORMS_KEY, {})[name];
  if (saved) {
    for (const el of fields) {
      const v = saved[fieldKey(el)];
      if (v === undefined) continue;
      if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) el.checked = v === true;
      else el.value = String(v);
    }
  }
  return () => {
    const all = read<Record<string, Record<string, string | boolean>>>(FORMS_KEY, {});
    all[name] = Object.fromEntries(
      fields.map((el) => [fieldKey(el), el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value]),
    );
    write(FORMS_KEY, all);
  };
}
