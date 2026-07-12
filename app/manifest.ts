import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  const { site } = getContent();

  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07111f",
    theme_color: "#07111f",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
