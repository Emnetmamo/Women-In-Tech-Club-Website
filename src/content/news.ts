import {
  FlowersArt,
  MedalArt,
  MegaphoneArt,
  SkillsArt,
  type Illustration,
} from "@/components/site/illustrations";

export type NewsItem = {
  title: string;
  /** Year-month-day. The page sorts by this, newest first. */
  date: string;
  kind: "Event" | "Story" | "Award";
  summary: string;
  /** Where to read more. */
  href: string;
  Art: Illustration;
};

// To add news, copy one entry, paste it below, and change the text.
export const NEWS: NewsItem[] = [
  {
    title: "Code Against Violence: Innovating for Safer Communities",
    date: "2025-11-22",
    kind: "Event",
    summary:
      "A full-day hackathon hosted by the club, challenging students to build technology that addresses gender-based violence.",
    href: "https://africa.engineering.cmu.edu/events/2025/11/22-gender-based-violence-hackathon.html",
    Art: SkillsArt,
  },
  {
    title: "Club wins the first Afretec Inclusion Award",
    date: "2025-05-12",
    kind: "Award",
    summary:
      "CMU-Africa tells the story behind the club and its 2025 Afretec Inclusion Award, which recognized work such as teaching coding and AI to primary school students.",
    href: "https://www.africa.engineering.cmu.edu/news/2025/05/12-wit-club.html",
    Art: MedalArt,
  },
  {
    title: "Redefine Possible: International Women's Day",
    date: "2025-03-15",
    kind: "Event",
    summary:
      "More than 150 people joined a day of panels, lightning talks, and workshops, organized with Women Techmakers and GDG Kigali.",
    href: "https://africa.engineering.cmu.edu/events/2025/03/15-international-womens-day.html",
    Art: FlowersArt,
  },
  {
    title: "Breaking barriers together with AnitaB.org",
    date: "2024-11-06",
    kind: "Story",
    summary:
      "The club partnered with CMU-Africa to host an AnitaB.org leadership event for educators, students, and tech professionals in Rwanda.",
    href: "https://africa.engineering.cmu.edu/news/2024/11/6-anita-b.html",
    Art: MegaphoneArt,
  },
];
