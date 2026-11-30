import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DAYMAKER",
    short_name: "DAYMAKER",
    description: "Snap a before and an after. Get a page that wins customers.",
    start_url: "/app",
    display: "standalone",
    background_color: "#f5f7f7",
    theme_color: "#0e3b43",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
