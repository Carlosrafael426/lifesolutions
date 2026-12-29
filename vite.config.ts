import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // caminhos relativos: funciona em GitHub Pages (user.github.io/repo/),
  // em subpasta, em domínio próprio e no preview local — sem hardcode do repo.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
  experimental: {
    // Imagens importadas no código viram './assets/...' tanto no navegador quanto no HTML
    // pré-renderizado (scripts/prerender.mjs). Sem isto o build do servidor gera '/assets/...'
    // (quebra em subpasta) e o do navegador uma URL absoluta: o HTML e a hidratação divergem.
    // Vale para as subpáginas também, porque elas têm <base href="../"> (ver produtos/index.html).
    renderBuiltUrl(filename, { hostType }) {
      if (hostType === 'js') return `./${filename}`
    },
  },
  build: {
    rolldownOptions: {
      input: { index: 'index.html', produtos: 'produtos/index.html' },
    },
  },
  server: {
    port: 3030,
    strictPort: true,
    host: true,
  },
  preview: {
    port: 3030,
    strictPort: true,
    host: true,
  },
})
