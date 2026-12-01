// Piccolo contenitore di stato, solo nel browser, condiviso tra componenti della stessa pagina.
// Nessun dato esce dalla pagina: serve solo a far parlare tra loro le parti interattive.

export function createStore<T extends object>(initial: T) {
  const state = { ...initial };
  const listeners = new Set<(s: T) => void>();
  return {
    get: () => state,
    set(part: Partial<T>) {
      Object.assign(state, part);
      listeners.forEach((f) => f(state));
    },
    subscribe(f: (s: T) => void) {
      listeners.add(f);
      f(state);
    },
  };
}
