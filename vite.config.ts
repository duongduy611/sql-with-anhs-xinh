import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/@codemirror/') || id.includes('node_modules/@uiw/') ||
              id.includes('node_modules/@lezer/') || id.includes('node_modules/codemirror')) return 'sql-editor';
          if (id.includes('node_modules/sql.js/')) return 'sqlite';
        },
      },
    },
  },
});
