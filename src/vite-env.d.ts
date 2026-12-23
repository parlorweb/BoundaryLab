/// <reference types="vite/client" />

interface SupabaseEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_PUBLISHABLE_KEY?: string;
  /** Older name for the same browser-safe key. */
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMetaEnv extends SupabaseEnv {}
