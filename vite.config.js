import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// base: './' ensures relative asset paths work seamlessly on both Netlify and GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
});
