import { createClient } from '@supabase/supabase-js';
import { useRuntimeConfig } from '#imports';

export function useSupabase() {
  const config = useRuntimeConfig().public;
  return createClient(config.supabaseUrl, config.supabaseAnonKey);
}