import { createClient } from "@supabase/supabase-js";

// The publishable key is designed for browser use. Netlify environment
// variables can override these defaults for other deployment environments.
const url = import.meta.env.VITE_SUPABASE_URL || "https://cwpdjywzuxqvwmghkrjm.supabase.co";
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_xIFzXDO4L6uP1icIYcUNaA_cN6IWktc";

export const supabase = createClient(url, key);
