import { create } from 'zustand'
import { supabase } from '../lib/supabase'

interface User {
  id: string
  email: string
  name: string | null
  role: string
}

interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: true,
  error: null,
  
  login: async (email, password) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      
      if (error) throw error
      
      // 模拟登录成功
      set({ 
        user: {
          id: '1',
          email: email,
          name: '测试用户',
          role: 'student'
        }, 
        loading: false 
      })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  
  register: async (email, password, name) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name }
        }
      })
      
      if (error) throw error
      
      // 模拟注册成功
      set({ 
        user: {
          id: '1',
          email: email,
          name: name,
          role: 'student'
        }, 
        loading: false 
      })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  
  logout: async () => {
    set({ loading: true })
    try {
      await supabase.auth.signOut()
      set({ user: null, loading: false })
    } catch (error: any) {
      set({ error: error.message, loading: false })
    }
  },
  
  checkAuth: async () => {
    set({ loading: true })
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        // 模拟用户数据
        set({ 
          user: {
            id: user.id || '1',
            email: user.email || 'test@example.com',
            name: '测试用户',
            role: 'student'
          }, 
          loading: false 
        })
      } else {
        set({ user: null, loading: false })
      }
    } catch (error: any) {
      // 开发模式下默认设置为未登录状态
      set({ user: null, loading: false })
    }
  }
}))