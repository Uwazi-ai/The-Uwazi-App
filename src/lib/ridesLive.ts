import { getFeature } from "@/lib/features";

// Rides opened at midnight Central on Oct 20, 2026 and closed at midnight Central on Nov 4, 2026.
// After close, rides are live only when the rides_enabled flag (or the env/test override) is on.
export const RIDES_OPEN_AT = Date.parse("2026-10-20T00:00:00-05:00");
export const RIDES_CLOSE_AT = Date.parse("2026-11-04T00:00:00-06:00");
const KEY = "uwazi-rides-live-test";

export function ridesAreLive({ allowTestFlag = true, now = Date.now() }: { allowTestFlag?: boolean | undefined; now?: number | undefined } = {}) {
  if (import.meta.env.VITE_POLL_RIDES_LIVE === "true") return true;
  if (getFeature("rides_enabled")) return true;
  if (now >= RIDES_OPEN_AT && now < RIDES_CLOSE_AT) return true;
  if (!allowTestFlag || typeof window === "undefined") return false;
  try {
    if (new URLSearchParams(window.location.search).get("live") === "1") sessionStorage.setItem(KEY, "1");
    return sessionStorage.getItem(KEY) === "1";
  } catch { return false; }
}
