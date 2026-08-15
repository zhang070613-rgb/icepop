import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: { rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } } },
  server: { host: true, port: 5173, proxy: { '/api': 'http://127.0.0.1:8787' } },
})
