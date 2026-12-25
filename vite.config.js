import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // The site is served from the root of the custom domain.
  base: '/',
  plugins: [react()],
});
