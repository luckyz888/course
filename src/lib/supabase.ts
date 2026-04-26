import { createClient } from '@supabase/supabase-js'

// 开发模式下的安全处理
let supabase: any = null

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 只有当URL和密钥都有效时才初始化
if (supabaseUrl && supabaseAnonKey && supabaseUrl.startsWith('http')) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
} else {
  // 开发模式下的模拟对象
  supabase = {
    auth: {
      signInWithPassword: async () => ({ error: { message: 'Supabase not configured' } }),
      signUp: async () => ({ error: { message: 'Supabase not configured' } }),
      signOut: async () => ({ error: { message: 'Supabase not configured' } }),
      getUser: async () => ({ data: { user: null } })
    },
    from: () => ({
      select: () => ({ single: async () => ({ data: null }) }),
      insert: async () => ({ error: null })
    })
  }
}

export { supabase }