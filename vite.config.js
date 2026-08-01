import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["estrado-icon.svg", "icons/apple-touch-icon.png"],
      manifest: {
        id: "/",
        name: "Constitución de Chile — Estrado",
        short_name: "Constitución",
        description:
          "Lee la Constitución Política de Chile, su historia de reformas y las leyes orgánicas que la desarrollan. Funciona sin conexión.",
        lang: "es-CL",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#f4f1ea",
        theme_color: "#10243b",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          {
            src: "/icons/icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,mjs}"],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith(".pdf"),
            handler: "CacheFirst",
            options: {
              cacheName: "documentos-oficiales",
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: ({ request }) => request.destination === "document",
            handler: "NetworkFirst",
            options: { cacheName: "app-shell" },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});
