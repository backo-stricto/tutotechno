import { defineConfig } from 'vite'

export default defineConfig({
  base: '/tutotechno/',
  build: {
    cssMinify: 'esbuild',
  },
})