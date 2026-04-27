import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from "vite-tsconfig-paths";

// https://vite.dev/config/
export default defineConfig({
  build: {
    sourcemap: false,
    minify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          supabase: ['@supabase/supabase-js'],
          codemirror: ['@codemirror/state', '@codemirror/view', '@codemirror/lang-python', '@codemirror/theme-one-dark', '@codemirror/commands'],
        },
      },
    },
  },
  plugins: [
    react(),
    tsconfigPaths()
  ],
})
