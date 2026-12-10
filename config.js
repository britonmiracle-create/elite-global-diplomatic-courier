const SUPABASE_URL = "https://wsuypphdvupcmqgduely.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_rkvP6lk0jgxgvkxcXQh1Fw_L6EMkfmu";

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
