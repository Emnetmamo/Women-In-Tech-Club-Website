import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { NEWS, parseNewsItem } from "@/content/news";

const STORY = { title: "Title", date: "2026-01-31", kind: "Event", summary: "Summary" };

describe("News stories", () => {
  it("lists the stories newest first", () => {
    const dates = NEWS.map((item) => item.date);
    expect(dates.length).toBeGreaterThan(0);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("only uses photos that exist", () => {
    const missing = NEWS.filter((item) => item.photo && !existsSync(`public${item.photo}`));
    expect(missing).toEqual([]);
  });

  it.each([{}, { href: "", photo: "", drawing: "" }, { href: null, photo: null, drawing: null }])(
    "accepts a story whose optional fields are empty: %j",
    (empty) => {
      const item = parseNewsItem("story.json", { ...STORY, ...empty });
      expect(item).not.toHaveProperty("href");
      expect(item).not.toHaveProperty("photo");
      expect(item.Art).toBeTypeOf("function");
    },
  );

  it.each([
    [{ title: " " }, "title"],
    [{ date: "2026-02-30" }, "2026-02-30"],
    [{ kind: "Party" }, "kind"],
    [{ href: "javascript:alert(1)" }, "https://"],
    [{ photo: "https://example.com/a.jpg" }, "/photos/"],
    [{ drawing: "robot" }, "robot"],
  ])("rejects %j and names the file", (change, reason) => {
    const parse = () => parseNewsItem("story.json", { ...STORY, ...change });
    expect(parse).toThrow("story.json");
    expect(parse).toThrow(reason);
  });
});
