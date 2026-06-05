import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://mjvswssrmqnqxbaaejcy.supabase.co";

const supabaseAnonKey = "sb_publishable_EkcHnL3MHyFjVB_u8BSWuQ_Ft0YIHd9";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
