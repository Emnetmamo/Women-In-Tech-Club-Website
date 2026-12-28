import type { LucideIcon } from "lucide-react";

// Spots around the edges of a section, clear of its text. The first four also show on phones.
const SPOTS = [
  "left-[5%] top-7 h-9 w-9 lg:h-12 lg:w-12",
  "right-[7%] top-9 h-8 w-8 lg:h-14 lg:w-14",
  "bottom-6 left-[22%] h-8 w-8 lg:h-11 lg:w-11",
  "bottom-8 right-[16%] h-8 w-8 lg:h-10 lg:w-10",
  "left-[15%] top-40 h-10 w-10 max-lg:hidden",
  "right-[17%] top-48 h-9 w-9 max-lg:hidden",
  "left-[29%] top-10 h-8 w-8 max-lg:hidden",
  "right-[30%] top-8 h-9 w-9 max-lg:hidden",
  "left-[1.5%] top-[38%] h-11 w-11 max-lg:hidden",
  "right-[1.5%] top-[45%] h-12 w-12 max-lg:hidden",
  "left-[2%] top-[68%] h-10 w-10 max-lg:hidden",
  "right-[2%] top-[76%] h-9 w-9 max-lg:hidden",
];

// For the first section of a page, which also has to stay clear of the menu and the headline.
const PAGE_TOP_SPOTS = [
  "left-[4%] top-[5.5rem] h-8 w-8 lg:left-[9%] lg:h-10 lg:w-10",
  "right-[5%] top-[5.5rem] h-8 w-8 lg:top-28 lg:h-12 lg:w-12",
  "bottom-6 left-[22%] h-8 w-8 lg:h-11 lg:w-11",
  "bottom-8 right-[16%] h-8 w-8 lg:h-10 lg:w-10",
  "left-[26%] top-24 h-9 w-9 max-lg:hidden",
  "right-[27%] top-24 h-9 w-9 max-lg:hidden",
  "bottom-10 left-[44%] h-9 w-9 max-lg:hidden",
  "left-[1.5%] top-[32%] h-10 w-10 max-lg:hidden",
  "right-[1.5%] top-[45%] h-11 w-11 max-lg:hidden",
  "left-[2%] top-[60%] h-10 w-10 max-lg:hidden",
  "right-[2%] top-[76%] h-9 w-9 max-lg:hidden",
  "bottom-20 left-[4%] h-9 w-9 max-lg:hidden",
];

const COLORS = ["text-primary/30", "text-blush-deep", "text-logo-teal/40"];
const MOVES = ["wit-float", "wit-drift", "wit-float-slow", "wit-tilt"];

/** Tech icons drifting behind a section, up to twelve. Purely decorative. */
export function FloatingIcons({
  icons,
  pageTop = false,
}: {
  icons: LucideIcon[];
  pageTop?: boolean;
}) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {(pageTop ? PAGE_TOP_SPOTS : SPOTS).slice(0, icons.length).map((spot, i) => {
        const Icon = icons[i]!;
        return (
          <Icon
            key={spot}
            className={`absolute ${spot} ${COLORS[i % COLORS.length]} ${MOVES[i % MOVES.length]}`}
            style={{ animationDelay: `${i * -1.7}s` }}
            strokeWidth={1.6}
          />
        );
      })}
    </div>
  );
}
