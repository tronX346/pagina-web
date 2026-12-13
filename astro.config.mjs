import { defineConfig } from 'astro/config';
// `site` queda pendiente hasta tener dominio (necesario para sitemap y Open Graph absolutos).
export default defineConfig({ build: { format: 'directory' } });
