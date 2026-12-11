import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Sitio estático: todo el contenido sale de src/perfil.config.ts al compilar.
export default defineConfig({
  output: 'static',
  prefetch: false,
  devToolbar: { enabled: false },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
