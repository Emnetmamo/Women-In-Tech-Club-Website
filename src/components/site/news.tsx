import {
  ArrowUpRight,
  Bell,
  Bookmark,
  Camera,
  Globe,
  Heart,
  Mail,
  MessageCircle,
  Mic,
  Newspaper,
  PenLine,
  Radio,
  Rss,
  Sparkles,
} from "lucide-react";
import { Link } from "@tanstack/react-router";

import { NEWS, type NewsItem } from "@/content/news";
import { FloatingIcons } from "./floating-icons";
import { NewspaperArt } from "./illustrations";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function NewsCard({ item, featured = false }: { item: NewsItem; featured?: boolean }) {
  const className = `wit-feature-card group flex h-full flex-col overflow-hidden rounded-3xl border border-blush bg-white shadow-soft focus-visible:outline-2 focus-visible:outline-primary ${
    featured ? "md:flex-row" : ""
  }`;

  const content = (
    <>
      {item.photo ? (
        <div
          className={`relative shrink-0 bg-blush-soft ${featured ? "h-64 md:h-auto md:min-h-80 md:w-2/5" : "h-48"}`}
        >
          <img src={item.photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
      ) : (
        <div
          className={`grid place-items-center bg-linear-to-br from-blush-soft to-blush ${
            featured ? "py-10 md:w-2/5" : "py-8"
          }`}
        >
          <item.Art
            className={`wit-feature-icon ${featured ? "h-44 w-44 md:h-56 md:w-56" : "h-32 w-32"}`}
          />
        </div>
      )}
      <div className={`flex flex-1 flex-col ${featured ? "justify-center p-8 md:p-12" : "p-7"}`}>
        <p className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="wit-gradient rounded-full px-3 py-1 font-semibold text-white">
            {item.kind}
          </span>
          <time dateTime={item.date}>{dateFormat.format(new Date(item.date))}</time>
        </p>
        <h2
          className={`mt-4 font-semibold leading-snug text-foreground transition-colors ${
            item.href ? "group-hover:text-primary" : ""
          } ${featured ? "text-2xl md:text-4xl" : "text-xl"}`}
        >
          {item.title}
        </h2>
        <p
          className={`mt-3 whitespace-pre-line leading-relaxed text-muted-foreground ${featured ? "text-lg" : ""}`}
        >
          {item.summary}
        </p>
        {item.href ? (
          <span
            className={`inline-flex items-center gap-1.5 pt-5 font-semibold text-primary ${featured ? "" : "mt-auto"}`}
          >
            Read more
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        ) : null}
      </div>
    </>
  );

  return item.href ? (
    <a href={item.href} target="_blank" rel="noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <article className={className}>{content}</article>
  );
}

export function News() {
  const [latest, ...older] = NEWS;

  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <div
        className="wit-blob wit-float -right-32 -top-28 h-[30rem] w-[30rem] bg-blush/80"
        aria-hidden="true"
      />
      <div
        className="wit-blob wit-float-slow -left-40 top-96 h-[24rem] w-[24rem] bg-logo-teal/20"
        aria-hidden="true"
      />
      <FloatingIcons
        pageTop
        icons={[
          Rss,
          Camera,
          Bell,
          Heart,
          Mic,
          Globe,
          PenLine,
          Radio,
          MessageCircle,
          Bookmark,
          Sparkles,
          Mail,
        ]}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          as="h1"
          eyebrow="News"
          title="What we've been up to"
          Icon={Newspaper}
          intro="Events, awards, and stories from the Women in Tech Club."
        />

        {latest ? (
          <Reveal className="mt-14">
            <NewsCard item={latest} featured />
          </Reveal>
        ) : null}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {older.map((item, i) => (
            <Reveal key={item.id} delay={i * 110}>
              <NewsCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <div className="flex flex-col items-center gap-6 rounded-3xl bg-linear-to-br from-blush-soft to-blush p-8 text-center md:flex-row md:p-10 md:text-left">
            <NewspaperArt className="h-28 w-28 shrink-0" />
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-foreground">
                Want to be in the next story?
              </h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Join an event, share your journey, or tell us what you're building.
              </p>
            </div>
            <Link
              to="/"
              hash="contact"
              className="wit-gradient wit-shine rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition-transform duration-300 hover:-translate-y-0.5"
            >
              Join Our Community
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
