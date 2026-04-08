import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && anon)

let browserSingleton = null

export function getSupabaseBrowserClient() {
  if (!isSupabaseConfigured) {
    if (typeof window !== 'undefined') {
      console.warn('[Supabase] Demo mode: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY')
    }
    return null
  }
  if (typeof window === 'undefined') return null
  if (!browserSingleton) {
    browserSingleton = createClient(url, anon, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  }
  return browserSingleton
}
