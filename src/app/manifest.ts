import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Telos Cart",
    short_name: "Telos Cart",
    description:
      "Next-generation digital and retail e-commerce storefront for Telos Cart.",
    start_url: "/",
    display: "standalone",
    background_color: "#141312",
    theme_color: "#141312",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
