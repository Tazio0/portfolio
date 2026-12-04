import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  publicDir: 'static',
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  build: {
    target: 'es2022',
    assetsInlineLimit: 0,
    sourcemap: false,
    // Three.js is a single shared renderer dependency; its minified vendor chunk is ~134 KB gzip.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'three-vendor';
        },
      },
    },
  },
});
