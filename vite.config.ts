import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// `build` renders every page to plain HTML in dist/client, which any static host can serve.
export default defineConfig({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      prerender: { enabled: true, failOnError: true, crawlLinks: false },
      // Pages become folders (news/index.html) so /news works on any host; hosts look for 404.html.
      pages: [
        { path: "/" },
        { path: "/news" },
        { path: "/404", prerender: { autoSubfolderIndex: false } },
      ],
    }),
    viteReact(),
  ],
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-query"],
  },
});
