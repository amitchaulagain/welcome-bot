import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [svelte()],
  base: '/',
  server: {
    host: '0.0.0.0', // listen on all interfaces
    port: 5173,      // optional, default Vite port
  }
});
