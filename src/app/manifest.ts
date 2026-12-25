import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Badre Ben Rabbar — Digital Infrastructure Student",
    short_name: "Badre Ben Rabbar",
    description:
      "Digital Infrastructure student from Laâyoune, Morocco, exploring systems administration, networking, cybersecurity, artificial intelligence, and technology entrepreneurship.",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#172c50",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
