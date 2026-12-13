import { useCallback, useReducer } from 'react';

type State<T> = { past: T[]; present: T; future: T[] };
type Action<T> =
  | { type: 'set'; value: T; commit: boolean }
  | { type: 'commit'; snapshot: T }
  | { type: 'undo' }
  | { type: 'redo' }
  | { type: 'reset'; value: T };

const LIMIT = 80;

function reducer<T>(s: State<T>, a: Action<T>): State<T> {
  switch (a.type) {
    case 'set':
      return a.commit ? { past: [...s.past, s.present].slice(-LIMIT), present: a.value, future: [] } : { ...s, present: a.value };
    case 'commit': // record a snapshot taken before a live (uncommitted) gesture
      return { past: [...s.past, a.snapshot].slice(-LIMIT), present: s.present, future: [] };
    case 'undo': {
      const prev = s.past[s.past.length - 1];
      return prev === undefined ? s : { past: s.past.slice(0, -1), present: prev, future: [s.present, ...s.future] };
    }
    case 'redo': {
      const [next, ...rest] = s.future;
      return next === undefined ? s : { past: [...s.past, s.present], present: next, future: rest };
    }
    case 'reset':
      return { past: [], present: a.value, future: [] };
  }
}

/** Undo/redo history. `set(v)` records a step; `set(v, false)` updates live (e.g. while dragging). */
export function useHistory<T>(initial: T) {
  const [state, dispatch] = useReducer(reducer<T>, { past: [], present: initial, future: [] });
  return {
    value: state.present,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    set: useCallback((value: T, commit = true) => dispatch({ type: 'set', value, commit }), []),
    commit: useCallback((snapshot: T) => dispatch({ type: 'commit', snapshot }), []),
    undo: useCallback(() => dispatch({ type: 'undo' }), []),
    redo: useCallback(() => dispatch({ type: 'redo' }), []),
    reset: useCallback((value: T) => dispatch({ type: 'reset', value }), []),
  };
}
