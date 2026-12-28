import {
  CalendarArt,
  FlowersArt,
  MedalArt,
  MegaphoneArt,
  NetworkingArt,
  NewspaperArt,
  SkillsArt,
  type Illustration,
} from "@/components/site/illustrations";

// Each story is a file in src/content/news/. The news form (.pages.yml) writes these files, so a
// field, kind or drawing added here has to be added there too.

const KINDS = ["Event", "Story", "Award"] as const;

const DRAWINGS: Record<string, Illustration> = {
  newspaper: NewspaperArt,
  calendar: CalendarArt,
  medal: MedalArt,
  megaphone: MegaphoneArt,
  laptop: SkillsArt,
  people: NetworkingArt,
  flowers: FlowersArt,
};

export type NewsItem = {
  id: string;
  title: string;
  /** Year-month-day. */
  date: string;
  kind: (typeof KINDS)[number];
  summary: string;
  /** Where to read more, if there is such a page. */
  href?: string;
  /** Shown instead of the drawing. */
  photo?: string;
  Art: Illustration;
};

function isRealDate(value: string) {
  const time = Date.parse(`${value}T00:00:00Z`);
  return !Number.isNaN(time) && new Date(time).toISOString().slice(0, 10) === value;
}

/** Checks one story file. A mistake stops the build, so the live site keeps its last good version. */
export function parseNewsItem(path: string, data: unknown): NewsItem {
  const fail = (problem: string): never => {
    throw new Error(`News story ${path}: ${problem}`);
  };
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return fail("the file should hold one story");
  }

  const fields = data as Record<string, unknown>;
  // The form may save an empty field as null, as "", or not at all.
  const optional = (name: string) => {
    const value = fields[name] ?? "";
    return typeof value === "string" ? value.trim() : fail(`"${name}" should be text`);
  };
  const required = (name: string) => optional(name) || fail(`"${name}" is missing`);

  const title = required("title");
  const summary = required("summary");
  const date = required("date");
  if (!isRealDate(date)) fail(`"${date}" is not a date like 2025-11-22`);
  const kindText = required("kind");
  const kind =
    KINDS.find((known) => known === kindText) ?? fail(`"kind" should be ${KINDS.join(", ")}`);
  const href = optional("href");
  if (href && !/^https?:\/\/\S+$/.test(href)) fail(`the link should start with https://`);
  const photo = optional("photo");
  if (photo && !photo.startsWith("/photos/")) fail(`the photo should be in /photos/`);
  const drawing = optional("drawing") || "newspaper";
  const Art = DRAWINGS[drawing] ?? fail(`there is no drawing called "${drawing}"`);

  return {
    id: path,
    title,
    date,
    kind,
    summary,
    Art,
    ...(href ? { href } : {}),
    ...(photo ? { photo } : {}),
  };
}

const files = import.meta.glob<unknown>("./news/*.json", { eager: true, import: "default" });

/** Every story, newest first. */
export const NEWS: NewsItem[] = Object.entries(files)
  .map(([path, data]) => parseNewsItem(path, data))
  .sort((a, b) => b.date.localeCompare(a.date));
