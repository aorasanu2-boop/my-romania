import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { prerenderPlugin } from './prerender.ts';

export default defineConfig({
  plugins: [react(), prerenderPlugin()],
  server: { port: 5173, host: true },
});
