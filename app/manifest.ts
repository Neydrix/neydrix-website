import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "NEYDRIX", short_name: "NEYDRIX", start_url: "/", display: "standalone", background_color: "#faf9f6", theme_color: "#2563eb", icons: [{ src: "/logo-mark.png", sizes: "any", type: "image/png" }] };
}
