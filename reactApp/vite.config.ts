import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../wwwroot/js/react', 
    emptyOutDir: true,
    rollupOptions: {
      // Changed from main.jsx to main.tsx
      input: './src/main.tsx', 
      output: {
        entryFileNames: 'builder-bundle.js',
        chunkFileNames: 'builder-bundle.js',
        assetFileNames: 'builder-bundle.[ext]'
      }
    }
  }
})
