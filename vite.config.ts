import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: {
    proxy: {
      "/api/products": {
        target: "http://localhost:5173",
        changeOrigin: true,
        rewrite: (path) => "/mock/products.json",
      },
      "/api/users": {
        target: "http://localhost:5173",
        changeOrigin: true,
        rewrite: (path) => "/mock/users.json",
      },
    },
  },
});
