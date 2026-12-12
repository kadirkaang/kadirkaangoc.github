import { defineConfig } from 'astro/config';

// Tailscale üzerinden önizleme + Glance container'ından sağlık kontrolü için
const ALLOWED_HOSTS = [
  'kadirs-mac-mini.tail3c3032.ts.net',
  '.ts.net',
  'host.docker.internal',
  'localhost',
];

export default defineConfig({
  site: 'https://kadirkaangoc.com',
  output: 'static',
  build: {
    format: 'directory',
  },
  server: { host: '127.0.0.1', allowedHosts: ALLOWED_HOSTS },
  preview: { host: '127.0.0.1', allowedHosts: ALLOWED_HOSTS },
});
