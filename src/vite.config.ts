import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import viteCompression from 'vite-plugin-compression';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(),
  // Bundle analyzer (only in analyze mode)
  visualizer({
    open: true,
    gzipSize: true,
    brotliSize: true,
    filename: 'dist/stats.html'
  }),
  // Gzip compression
  viteCompression({
    algorithm: 'gzip',
    ext: '.gz',
    threshold: 1024 // Only compress files > 1KB
  }),
  // Brotli compression (better compression than gzip)
  viteCompression({
    algorithm: 'brotliCompress',
    ext: '.br',
    threshold: 1024
  })],
  build: {
    // Generate sourcemaps for debugging
    sourcemap: true,
    // Optimize chunks
    rollupOptions: {
      output: {
        // Manual chunk splitting for better caching
        manualChunks: {
          // React core
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // UI libraries
          'ui-vendor': ['lucide-react'],
          // Data fetching
          'query-vendor': ['@tanstack/react-query'],
          // State management
          'state-vendor': ['zustand']
        }
      }
    },
    // Chunk size warnings
    chunkSizeWarningLimit: 500 // Warn if chunk > 500KB
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', '@tanstack/react-query', 'zustand']
  }
});