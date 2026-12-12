import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5174,
    strictPort: true,
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@phpsoftbox/react-softbox': path.resolve(import.meta.dirname, '../src'),
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
});
