import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface SupabaseConfig {
  url: string;
  key: string;
}

/** Null when this build has no usable Supabase settings. The app then runs in Guest Mode only. */
export function supabaseConfig(env: SupabaseEnv): SupabaseConfig | null {
  const url = env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '');
  const key = (env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY)?.trim();
  if (!url || !key || !/^https?:\/\//.test(url) || !URL.canParse(url)) return null;
  return { url, key };
}

export const config = supabaseConfig(import.meta.env);

export const supabase: SupabaseClient | null = config && createClient(config.url, config.key);
