import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/acd-personal-task-manager/',
  plugins: [react()],
})
