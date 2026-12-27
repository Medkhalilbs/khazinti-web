import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/',
  build: {
    outDir: 'dist',
    // Same browser support as before Vite 8, whose default drops Safari < 16.4 and Chrome < 111
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    assetsDir: 'assets'
  }
})
