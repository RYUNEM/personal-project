import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://oesbqyoehtnwblpmefbm.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lc2JxeW9laHRud2JscG1lZmJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg1MDM3MDMsImV4cCI6MjA4NDA3OTcwM30.q-yMKKdv0r-SfUktXPCavQLQZlANu0pG2O6A7mQGFWs";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
