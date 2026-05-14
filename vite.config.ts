import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import path from 'node:path';

export default defineConfig({
  root: 'frontend',
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      '@shared': path.resolve(__dirname, 'shared')
    }
  },
  build: {
    outDir: '../dist/frontend',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
