// Supabase client initialization file.
// It detects if the keys are set and creates the connection.
import { createClient } from "@supabase/supabase-js";

// Read variables from process.env
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// Check if keys are valid and not default placeholder strings
export const isSupabaseConfigured = () => {
  return (
    supabaseUrl !== "" &&
    supabaseUrl !== "your_supabase_url_here" &&
    supabaseAnonKey !== "" &&
    supabaseAnonKey !== "your_supabase_anon_key_here" &&
    (supabaseUrl.startsWith("http://") || supabaseUrl.startsWith("https://"))
  );
};

// Use the service role key if available (allows bypassing RLS on server updates),
// otherwise use the default public anon key.
const targetKey = supabaseServiceKey || supabaseAnonKey;

// Initialize and export the client.
// Uses a dummy client if keys are missing to prevent build-time crashes.
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, targetKey, {
      auth: {
        persistSession: false, // Don't persist session in serverless env
      },
    })
  : createClient("https://placeholder.supabase.co", "placeholder-key");
