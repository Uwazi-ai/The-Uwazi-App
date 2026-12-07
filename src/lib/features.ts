import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/** Off-season feature flags. A missing platform_settings row means the default below. */
export const FEATURE_DEFAULTS = {
  rides_enabled: false,
  practice_ballot_enabled: false,
  badges_levels_enabled: false,
  compass_photo_enabled: false,
  my_city_nav_enabled: false,
  watch_tab_enabled: false,
} as const;

export type FeatureKey = keyof typeof FEATURE_DEFAULTS;
export type Features = Record<FeatureKey, boolean>;
export const FEATURE_KEYS = Object.keys(FEATURE_DEFAULTS) as FeatureKey[];

let cache: Features = { ...FEATURE_DEFAULTS };
let loaded: Promise<void> | null = null;
const listeners = new Set<(f: Features) => void>();

export const parseFlag = (v: unknown) => v === true || v === "true" || v === '"true"';

export function applyFeatureRows(rows: { key: string; value: unknown }[]) {
  const next: Features = { ...FEATURE_DEFAULTS };
  for (const r of rows) if ((FEATURE_KEYS as string[]).includes(r.key)) next[r.key as FeatureKey] = parseFlag(r.value);
  cache = next;
  listeners.forEach((l) => l(cache));
}

export function loadFeatures(force = false) {
  if (!loaded || force) {
    loaded = Promise.resolve(
      supabase.from("platform_settings").select("key, value").in("key", FEATURE_KEYS)
    ).then(({ data }) => applyFeatureRows((data ?? []) as any)).catch(() => { /* keep defaults */ });
  }
  return loaded;
}

/** Non-hook getter: last loaded values, or defaults before the first load. */
export const getFeatures = (): Features => cache;
export const getFeature = (k: FeatureKey) => cache[k];

export function useFeatures(): Features {
  const [f, setF] = useState<Features>(cache);
  useEffect(() => {
    listeners.add(setF);
    loadFeatures();
    setF(cache);
    return () => { listeners.delete(setF); };
  }, []);
  return f;
}
