import { createFileRoute } from "@tanstack/react-router";

import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Purpose } from "@/components/site/purpose";
import { Partners } from "@/components/site/partners";
import { Leadership } from "@/components/site/leadership";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Women in Tech Club | Carnegie Mellon University Africa" },
      {
        name: "description",
        content:
          "Women in Tech is a student-led club at Carnegie Mellon University Africa in Kigali, building a supportive community for women and allies in technology.",
      },
      { property: "og:title", content: "Women in Tech Club | Carnegie Mellon University Africa" },
      {
        property: "og:description",
        content:
          "A student-led community in Kigali where women and allies discuss, network, and grow in technology.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

export function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Purpose />
        <Partners />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
