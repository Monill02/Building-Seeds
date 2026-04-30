import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 8765,
    strictPort: true,
    open: true,
  },
});
