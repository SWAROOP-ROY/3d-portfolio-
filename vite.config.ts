import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured for GitHub Pages at https://swaroop-roy.github.io/portfolio/
// Override via VITE_BASE_PATH if deploying to a custom domain or user-root repo.
const basePath = process.env.VITE_BASE_PATH ?? '/portfolio/';

export default defineConfig({
  plugins: [react()],
  base: basePath,
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
