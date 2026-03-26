import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import config from "@/config/config.js";

const SUPABASE_URL = config.SUPABASE_URL;

const SUPABASE_PUBLISHABLE_KEY = config.SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient<Database>(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      storage: localStorage,
    },
  },
);
