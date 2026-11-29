import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';   // plugin de Tailwind v4 para Vite
 
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),         // soporte para React (JSX, recarga en caliente)
    tailwindcss(),   // procesa las clases de Tailwind
  ],
  server: {
    port: 5173,          // puerto de la app
    strictPort: true,    // si el puerto está ocupado, avisa en vez de cambiarlo solo
    proxy: {
      // El frontend se comunica directamente con el monolito.
      '/api': {
        target: 'http://127.0.0.1:8091',
        changeOrigin: true,
      },
    },
  },
});
