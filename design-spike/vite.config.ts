import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Throwaway spike: one HTML entry per component library so their global CSS never mixes.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } },
  build: {
    rollupOptions: {
      input: ['index.html', 'mantine.html', 'mui.html', 'shadcn.html', 'heroui.html'],
    },
  },
})
