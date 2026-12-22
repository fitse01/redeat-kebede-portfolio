import type { MetadataRoute } from "next";
import { SEO_DESCRIPTION } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Redeat Kebede — Full-Stack Developer",
    short_name: "Redeat",
    description: SEO_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#F8F5EF",
    theme_color: "#F8F5EF",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
