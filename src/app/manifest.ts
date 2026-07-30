import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Badr Ben Rabbar — Cybersecurity & Digital Infrastructure",
    short_name: "Badr Ben Rabbar",
    description:
      "I build secure, scalable, and intelligent digital infrastructures by combining Cybersecurity, Artificial Intelligence, Network Engineering, and Automation.",
    start_url: "/en",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#050816",
    icons: [
      { src: "/icon.png", sizes: "64x64", type: "image/png" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
