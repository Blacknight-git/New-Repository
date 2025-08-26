import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lrfamxehbrnhweivqkzz.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxyZmFteGVoYnJuaHdlaXZxa3p6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1MTU5NTYsImV4cCI6MjA3MTA5MTk1Nn0.t7FszFspA8tsjaLwQhxvgjKdIBsaHYxnqA8ZIGqU8iw'

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase URL or Anon Key. Check your .env file.');
  throw new Error('Supabase configuration is incomplete.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);