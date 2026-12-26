import { defineConfig } from 'astro/config';

// endereço final do site: usado na imagem e nos dados de compartilhamento
export default defineConfig({
  site: 'https://case-adapta.netlify.app',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
