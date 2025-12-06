// frontend/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use a relative base so built index.html references ./assets/... (works inside Electron)
export default defineConfig({
  base: './',
  plugins: [react()],
});
