import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://alejandro-torres.com',
  output: 'static',
  trailingSlash: 'always',
  server: { host: '127.0.0.1', port: 4321 },
});
