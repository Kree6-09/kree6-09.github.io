import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["estrado-icon.svg"],
      manifest: {
        name: "Estrado — Práctica de Derecho",
        short_name: "Estrado",
        description: "Practica exámenes de derecho chileno: quizzes, casos, práctica oral y debates.",
        lang: "es-CL",
        start_url: "/",
        display: "standalone",
        background_color: "#10243b",
        theme_color: "#10243b",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico}"],
      },
    }),
  ],
});
