import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const apiUrl = process.env.RCDS_API_URL ?? "http://127.0.0.1:3001";

export default defineConfig({
  plugins: [react()],
  publicDir: "../../fixtures/media",
  server: {
    proxy: {
      "/api": {
        target: apiUrl,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
