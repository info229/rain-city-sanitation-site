import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rain City Sanitation",
    short_name: "Rain City",
    description:
      "Junk removal, storm debris and yard waste removal, roof moss removal and pressure washing in Kirkland, Seattle and the Eastside.",
    start_url: "/",
    display: "browser",
    background_color: "#07121F",
    theme_color: "#07121F",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
