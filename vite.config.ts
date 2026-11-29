import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Caminho em que a página é servida.
// - GitHub Pages (repositório de projeto): /victory-native-prd/  (padrão)
// - Vercel, Netlify ou domínio próprio na raiz: BASE_PATH=/
function basePath(): string {
  const raw = process.env.BASE_PATH?.trim() || '/victory-native-prd/'
  const withLead = raw.startsWith('/') ? raw : `/${raw}`
  return withLead.endsWith('/') ? withLead : `${withLead}/`
}

export default defineConfig({
  base: basePath(),
  plugins: [react(), tailwindcss()],
})
