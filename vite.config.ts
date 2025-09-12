import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // This will allow any URL from ngrok's free tier
    allowedHosts: ['.ngrok-free.app'],
  },
});
