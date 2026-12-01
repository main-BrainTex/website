// Stato condiviso tra i passi della pagina Prova BrainTex (versione completa): le scelte fatte sul tablet
// alimentano il report della pezza e il passaggio al nuovo articolo.
import type { Severity } from '../data/samples';
import { createStore } from './store';

export type Outcome = 'confirmed' | 'rejected' | 'filtered' | 'auto-rejected';

export interface Decision {
  at: number;
  group: string;
  name: string;
  sev: Severity;
  outcome: Outcome;
  comment: string;
  /** Gravità decisa da BrainTex con quello che ha imparato (non dall'operatore). */
  learned: boolean;
  alarm: boolean;
}

export interface DemoState {
  decisions: Decision[];
  /** Gruppi che l'operatore ha indicato come "non è un difetto". */
  rejected: string[];
  /** Gravità corrette dall'operatore, per gruppo. */
  learnedSev: Record<string, Severity>;
  done: boolean;
}

export const demo = createStore<DemoState>({ decisions: [], rejected: [], learnedSev: {}, done: false });
