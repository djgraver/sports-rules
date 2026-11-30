import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// Paths are relative to the manifest's own URL, so they work under the GitHub Pages base path.
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "./",
    name: "Rules Ref",
    short_name: "Rules Ref",
    description: "Rules answers for amateur sport, with citations.",
    start_url: "./",
    scope: "./",
    // Full screen on Android (no browser bar or status bar); browsers that can't fall back to standalone.
    display: "fullscreen",
    display_override: ["fullscreen", "standalone"],
    orientation: "portrait",
    background_color: "#f7f7f5",
    theme_color: "#14532d",
    categories: ["sports", "reference"],
    icons: [
      { src: "icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
