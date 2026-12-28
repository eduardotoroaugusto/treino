import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Tailwind v4 entra como plugin do Vite: não precisa de postcss.config nem tailwind.config
  plugins: [react(), tailwindcss()],
})
