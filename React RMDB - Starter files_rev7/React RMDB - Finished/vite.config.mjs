import { defineConfig } from 'vite';

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/react_rmdb/' : '/',
  build: { outDir: 'build' },
  server: { port: 3000 },
}));
