// Stato condiviso tra configuratore della linea, calcolatore e riepilogo (versione completa).
// Nessun dato esce dalla pagina finché il visitatore non decide di inviarlo dal modulo di contatto.
import { createStore } from './store';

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
  inputs?: PlanSection;
  results?: PlanSection;
}

const store = createStore<PlanState>({});

export const setPlan = store.set;
export const onPlan = store.subscribe;
