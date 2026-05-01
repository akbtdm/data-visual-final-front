import { useEffect, useState } from "react";

export type FetchState<T> =
  | { status: "loading"; data: null; error: null }
  | { status: "ready"; data: T; error: null }
  | { status: "error"; data: null; error: Error };

const cache = new Map<string, Promise<unknown>>();

export function loadJson<T>(path: string): Promise<T> {
  const cached = cache.get(path) as Promise<T> | undefined;
  if (cached) return cached;

  const p = fetch(path)
    .then((r) => {
      if (!r.ok) throw new Error(`Failed to load ${path}: ${r.status}`);
      return r.json() as Promise<T>;
    })
    .catch((err: unknown) => {
      cache.delete(path);
      throw err;
    });
  cache.set(path, p);
  return p;
}

export function useJson<T>(path: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    status: "loading",
    data: null,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading", data: null, error: null });
    loadJson<T>(path)
      .then((data) => {
        if (cancelled) return;
        setState({ status: "ready", data, error: null });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const error = err instanceof Error ? err : new Error(String(err));
        setState({ status: "error", data: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return state;
}
