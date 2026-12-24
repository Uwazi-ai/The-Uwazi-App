import { useCallback, useEffect, useState } from "react";

const cache = new Map<string, unknown>();

export type Loaded<T> = { data: T | undefined; loading: boolean; failed: boolean; retry: () => void };

/** Loads once per key and keeps the last answer in memory, so returning to a screen shows it at once. */
export function useLoad<T>(key: string, load: () => Promise<T>): Loaded<T> {
  const [data, setData] = useState<T | undefined>(() => cache.get(key) as T | undefined);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(!cache.has(key));
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setFailed(false);
    if (!cache.has(key)) setLoading(true);
    load()
      .then((value) => {
        cache.set(key, value);
        if (live) setData(value);
      })
      .catch(() => {
        if (live && !cache.has(key)) setFailed(true);
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
    // `load` is a stable generated function; the key names it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  return { data, loading, failed, retry };
}
