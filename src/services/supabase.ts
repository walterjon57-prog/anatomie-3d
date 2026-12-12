import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/** `null`, solange keine Supabase-Zugangsdaten in .env.local stehen – die App läuft dann ohne Konten. */
export const supabase = url && anonKey ? createClient(url, anonKey) : null
