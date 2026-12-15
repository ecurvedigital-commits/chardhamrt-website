import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 5173 is used by the CMS admin panel
  server: { port: 3000, strictPort: true },
  build: {
    // pages are large static JSX trees; each page is its own lazy chunk
    chunkSizeWarningLimit: 1500,
  },
});
