import { useEffect, useReducer } from 'react';
import { Storage } from './storage';

/** Renders the component again whenever saved study data changes, so it can read `Storage` directly. */
export function useStorage(): void {
  const [, refresh] = useReducer((n: number) => n + 1, 0);
  useEffect(() => Storage.subscribe(refresh), []);
}
