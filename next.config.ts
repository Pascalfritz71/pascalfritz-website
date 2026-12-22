import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Addresses of the former go-kart site lead to the matching pages here
  async redirects() {
    return [
      { source: "/:lang(en|de)/components", destination: "/:lang/projects/ekart#baugruppen", permanent: true },
      { source: "/:lang(en|de)/components/:slug", destination: "/:lang/projects/ekart/:slug", permanent: true },
      { source: "/:lang(en|de)/technical", destination: "/:lang/projects/ekart#baugruppen", permanent: true },
      { source: "/:lang(en|de)/build", destination: "/:lang/projects/ekart#baugruppen", permanent: true },
      { source: "/:lang(en|de)/projects", destination: "/:lang#projekte", permanent: false },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
