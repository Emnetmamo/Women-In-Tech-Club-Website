import type { LucideIcon } from "lucide-react";

import { Reveal } from "./reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  Icon: LucideIcon;
  intro?: string;
  /** Use "h1" when this heading is the page's own title. */
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  Icon,
  intro,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-2.5 rounded-full border border-blush bg-blush-soft py-1.5 pl-1.5 pr-4 text-sm font-semibold text-primary">
        <span className="wit-gradient grid h-7 w-7 place-items-center rounded-full text-white">
          <Icon className="wit-icon-pulse h-4 w-4" aria-hidden="true" />
        </span>
        {eyebrow}
      </span>
      <Heading className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
        {title}
      </Heading>
      {intro ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
    </Reveal>
  );
}
