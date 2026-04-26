import { createClient, SupabaseClient } from "@supabase/supabase-js";

type BackendMode = "supabase" | "firebase";

type BackendConfig = {
  mode: BackendMode;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
};

const config: BackendConfig = {
  mode: "supabase",
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
};

let supabase: SupabaseClient | null = null;

export function getBackendMode(): BackendMode {
  return config.mode;
}

export function getSupabaseClient() {
  if (config.mode !== "supabase") {
    throw new Error("Supabase aktif degil.");
  }
  if (!config.supabaseUrl || !config.supabaseAnonKey) {
    throw new Error("Supabase environment degiskenleri eksik.");
  }
  if (!supabase) {
    supabase = createClient(config.supabaseUrl, config.supabaseAnonKey);
  }
  return supabase;
}
