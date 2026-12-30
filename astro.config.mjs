import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://josejavi.es',
  // Conserva los espacios entre elementos en línea (Astro 7 los elimina por defecto).
  compressHTML: true,
  markdown: {
    shikiConfig: { theme: 'github-dark-default' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
