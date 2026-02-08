import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/mobile-wedding-invitation/',
  plugins: [react()],
})
