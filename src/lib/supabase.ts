import { createClient } from '@supabase/supabase-js';
import { useRuntimeConfig } from '#imports';

export function getSupabase() {
  const config = useRuntimeConfig();
  return createClient(config.supabaseUrl, config.supabaseAnonKey);
}