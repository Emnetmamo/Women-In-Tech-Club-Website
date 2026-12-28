import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { News } from "@/components/site/news";

const TITLE = "News | Women in Tech Club, CMU-Africa";
const DESCRIPTION =
  "Events, awards, and stories from the Women in Tech Club at Carnegie Mellon University Africa in Kigali.";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
  }),
  component: NewsPage,
});

export function NewsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <News />
      </main>
      <Footer />
    </div>
  );
}
