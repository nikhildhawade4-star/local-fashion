
// Local Fashion - Supabase Configuration

const SUPABASE_URL = "https://imbbrengyvvtgtekpsmb.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_biTYYljLUGNFkDgpk7_IYg_VqJfyp7I";

// Initialize Supabase client
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
