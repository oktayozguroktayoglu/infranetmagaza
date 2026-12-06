import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  // Uzak fotoğraf kaynakları: <Image> ile kullanılan bu adreslerdeki görseller build sırasında indirilip optimize edilir.
  image: {
    domains: ['images.pexels.com', 'images.unsplash.com', 'cdn.pixabay.com', 'upload.wikimedia.org', 'thumb.wikimedia.org'],
  },
  site: 'https://oktayozguroktayoglu.github.io',
  base: '/infranetmagaza',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
