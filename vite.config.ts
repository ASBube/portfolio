// Vite + TanStack Start config.
// Plugin order matters: tsConfigPaths/tailwind first, tanstackStart before
// nitro, viteReact last.
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR
      // error wrapper). nitro/vite builds from this.
      server: { entry: "server" },
      // Static hosting (Apache/cPanel): prerender every route to HTML at build
      // time and ship an SPA shell for anything not prerendered, so there is no
      // Node process to run in production. Requires that no route depends on a
      // server function or a request-time loader.
      prerender: {
        enabled: true,
        crawlLinks: true,
        // crawlLinks follows every href, including /resume.pdf — and writing the
        // "page" back out re-encodes the binary and corrupts the file. Only
        // prerender extensionless paths (real routes).
        filter: (page) => !/\.[a-z0-9]+$/i.test(page.path),
      },
    }),
    // Static build target: emits plain HTML + assets into .output/public with no
    // server to run. Swap the preset (e.g. "node-server", "cloudflare_module")
    // if a server function is ever reintroduced.
    nitro(),
    viteReact(),
  ],
  resolve: {
    // Keep a single copy of React/TanStack in the graph (hooks + router context
    // break with duplicates).
    dedupe: [
      "react",
      "react-dom",
      "@tanstack/react-router",
      "@tanstack/react-start",
      "@tanstack/react-query",
    ],
  },
});
