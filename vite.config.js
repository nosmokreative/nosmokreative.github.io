import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH: "/" para o repo nosmokreative.github.io (site de usuário).
// Para testar num repo de projeto (ex.: nosmokreative/portfolio-teste), use BASE_PATH=/portfolio-teste/
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
});
