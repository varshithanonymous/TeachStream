import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://yqolsqaizlklnyogkzmm.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlxb2xzcWFpemxrbG55b2drem1tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM2NjYxNjcsImV4cCI6MjA3OTI0MjE2N30.IXk2my2zjOZ5fIdX_tCOH-DjyZPPqr5vrTGJHSJMNgc';
const tableName = process.env.NEXT_PUBLIC_TABLE_NAME || 'form_submissions';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Supabase environment variables missing!');
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitForm(formData) {
  if (!supabase) {
    throw new Error('Supabase client not initialized. Check environment variables.');
  }

  const { data, error } = await supabase
    .from(tableName)
    .insert([{
      website_name: process.env.NEXT_PUBLIC_WEBSITE_NAME || 'TeachStream',
      ...formData,
      created_at: new Date().toISOString()
    }]);
  
  if (error) {
    console.error('Supabase error:', error);
    throw error;
  }
  
  return data;
}
