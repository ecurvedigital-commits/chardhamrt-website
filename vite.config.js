import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // pages are large static JSX trees; each page is its own lazy chunk
    chunkSizeWarningLimit: 1500,
  },
});
