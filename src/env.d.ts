/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY: string;
  readonly VITE_SUPABASE_PROJECT_ID: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_PAYMENTS_CLIENT_TOKEN?: string;
  readonly VITE_POLL_RIDES_LIVE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
