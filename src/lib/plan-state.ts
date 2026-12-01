// Stato condiviso, solo nel browser, tra configuratore della linea, scelta delle funzioni, calcolatore, scheda del reparto e riepilogo (versione completa).
// Nessun dato esce dalla pagina finché il visitatore non decide di inviarlo dal modulo di contatto.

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

const state: PlanState = {};
const listeners = new Set<(s: PlanState) => void>();

export function setPlan(part: Partial<PlanState>) {
  Object.assign(state, part);
  listeners.forEach((f) => f(state));
}

export function onPlan(f: (s: PlanState) => void) {
  listeners.add(f);
  f(state);
}
