import { createServerFn } from "@tanstack/react-start";

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";
const SITE_URL = "https://uwaziapp.uwazi.ai/";

export type SEOStatusResult = {
  site_url: string;
  connected: boolean;
  lovable_api_key_present: boolean;
  gsc_api_key_present: boolean;
  sites: { siteUrl: string; permissionLevel: string | null }[] | null;
  site_in_console: boolean;
  permission_level?: string | undefined;
  /** Raw verification reply as JSON text. */
  verification: string | null;
  verified: boolean;
  errors: string[];
};

/** Reports whether Google Search Console is connected and the site is verified. Returns no secrets. */
export const seoStatus = createServerFn({ method: "GET" }).handler(async (): Promise<SEOStatusResult> => {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const gscKey = process.env["GOOGLE_SEARCH_CONSOLE_API_KEY"];

  const result: SEOStatusResult = {
    site_url: SITE_URL,
    connected: Boolean(lovableKey && gscKey),
    lovable_api_key_present: Boolean(lovableKey),
    gsc_api_key_present: Boolean(gscKey),
    sites: null,
    site_in_console: false,
    verification: null,
    verified: false,
    errors: [],
  };
  if (!lovableKey || !gscKey) return result;

  const headers = { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": gscKey };

  try {
    const r = await fetch(`${GATEWAY}/webmasters/v3/sites`, { headers });
    const body = (await r.json()) as { siteEntry?: { siteUrl: string; permissionLevel?: string | undefined }[] | undefined };
    if (r.ok) {
      const entries = body.siteEntry ?? [];
      result.sites = entries.map((s) => ({ siteUrl: s.siteUrl, permissionLevel: s.permissionLevel ?? null }));
      const match = entries.find((s) => s.siteUrl === SITE_URL);
      result.site_in_console = Boolean(match);
      if (match?.permissionLevel) result.permission_level = match.permissionLevel;
    } else {
      result.errors.push(`sites: ${r.status} ${JSON.stringify(body)}`);
    }
  } catch (e) {
    result.errors.push(`sites: ${(e as Error).message}`);
  }

  try {
    const r = await fetch(`${GATEWAY}/siteVerification/v1/webResource/${encodeURIComponent(SITE_URL)}`, { headers });
    if (r.ok) {
      result.verification = JSON.stringify(await r.json());
      result.verified = true;
    } else {
      result.verification = JSON.stringify(await r.json().catch(() => ({})));
    }
  } catch (e) {
    result.errors.push(`verification: ${(e as Error).message}`);
  }

  return result;
});
