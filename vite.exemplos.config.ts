// A página de exemplos e a tela de prova. Prévia na porta 5318.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

const raiz = resolve(import.meta.dirname, 'exemplos');

export default defineConfig({
  root: raiz,
  plugins: [react()],
  resolve: { alias: { 'marco-zero-ui/estilo.css': resolve(import.meta.dirname, 'src/estilo.css'), 'marco-zero-ui': resolve(import.meta.dirname, 'src/index.ts') } },
  server: { host: true, port: 5318, strictPort: true },
  preview: { host: true, port: 5318, strictPort: true },
  build: {
    target: 'es2022',
    outDir: resolve(raiz, 'dist'),
    emptyOutDir: true,
    rollupOptions: { input: { index: resolve(raiz, 'index.html'), reservas: resolve(raiz, 'reservas.html') } },
  },
});
