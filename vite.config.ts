import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path cho GitHub Pages dạng project: https://<owner>.github.io/Wen-xoyo/
// Dùng domain riêng ở gốc thì đổi thành '/'. Xem README.md.
export default defineConfig({
  base: '/Wen-xoyo/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
