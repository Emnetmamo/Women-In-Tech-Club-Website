import { createFileRoute } from "@tanstack/react-router";

import { NotFound } from "@/components/site/not-found";

// Built to 404.html, which static hosts show for any address that doesn't exist.
export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [
      { title: "Page not found | Women in Tech Club" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFound,
});
