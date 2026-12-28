import type { ReactNode } from "react";

/*
 * The club's own illustrations, drawn in the logo colors and light pink. Each one has a small
 * looping animation (the `art-*` classes in styles.css) that stops for visitors who prefer
 * reduced motion.
 */

const INK = "#07405c";
const TEAL = "#009aa6";
const BLUE = "#0076a8";
const PINK = "#f4aecb";
const BLUSH = "#f9cfe0";

export type Illustration = (props: { className?: string }) => ReactNode;

function Art({
  className = "",
  children,
}: {
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`overflow-visible ${className}`}
      fill="none"
      stroke={INK}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const BLOBS = [
  "M62 8C88 6 112 26 112 54C112 84 92 112 60 111C30 110 8 92 9 60C10 32 34 10 62 8Z",
  "M52 10C80 2 108 20 111 50C114 80 98 106 68 111C36 116 10 98 8 66C6 38 24 18 52 10Z",
  "M66 7C94 12 116 36 110 66C105 94 82 114 54 110C26 106 6 84 10 54C14 24 38 2 66 7Z",
];

function Blob({ shape = 0, fill = BLUSH }: { shape?: number; fill?: string }) {
  return <path className="art-breathe" d={BLOBS[shape]} fill={fill} stroke="none" />;
}

function Sparkle({
  x,
  y,
  r = 7,
  fill = "#fff",
}: {
  x: number;
  y: number;
  r?: number;
  fill?: string;
}) {
  const q = r * 0.28;
  return (
    <path
      className="art-twinkle"
      style={{ animationDelay: `${((x + y) % 5) * -0.4}s` }}
      strokeWidth={2.2}
      fill={fill}
      d={`M${x} ${y - r}L${x + q} ${y - q}L${x + r} ${y}L${x + q} ${y + q}L${x} ${y + r}L${x - q} ${y + q}L${x - r} ${y}L${x - q} ${y - q}Z`}
    />
  );
}

/** A flag waving on a summit. */
export const MissionArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob fill="#fdeef4" />
    <circle className="art-bob" cx="92" cy="34" r="10" fill={PINK} />
    <path d="M44 98L78 54L110 98Z" fill={BLUE} />
    <path d="M10 98L50 42L88 98Z" fill={TEAL} />
    <path d="M50 42L38 59L46 64L52 58L58 65L63 60Z" fill="#fff" />
    <path d="M50 42V12" />
    <path className="art-wave-flag" d="M50 13C58 8 64 18 77 12V28C64 34 58 24 50 29Z" fill={PINK} />
    <path className="art-dash" d="M34 97C44 88 40 82 50 78C58 75 54 69 53 66" stroke="#fff" />
    <Sparkle x={24} y={34} />
  </Art>
);

/** A telescope finding a star. */
export const VisionArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={1} fill="#fff" />
    <path d="M56 72L38 106M60 72L62 108M64 72L84 104" />
    <g className="art-look">
      <g transform="rotate(-28 60 64)">
        <rect x="22" y="56" width="22" height="16" rx="3" fill={PINK} />
        <rect x="42" y="52" width="30" height="24" rx="4" fill={TEAL} />
        <rect x="70" y="47" width="26" height="34" rx="5" fill={BLUE} />
        <path d="M89 48V80" stroke="#fff" />
      </g>
    </g>
    <circle cx="60" cy="72" r="5" fill="#fff" />
    <Sparkle x={104} y={18} r={13} fill={PINK} />
    <Sparkle x={74} y={14} r={6} />
    <Sparkle x={24} y={30} r={8} fill={BLUSH} />
  </Art>
);

/** Two people mid-conversation. */
export const DiscussionArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={2} />
    <g className="art-bob">
      <path
        d="M24 18H76C83 18 88 23 88 30V50C88 57 83 62 76 62H46L30 76V62H24C17 62 12 57 12 50V30C12 23 17 18 24 18Z"
        fill={TEAL}
      />
      {[34, 50, 66].map((x, i) => (
        <circle
          key={x}
          className="art-typing"
          style={{ animationDelay: `${i * 0.18}s` }}
          cx={x}
          cy="40"
          r="4.5"
          fill="#fff"
          stroke="none"
        />
      ))}
    </g>
    <g className="art-bob art-late">
      <path
        d="M58 60H98C105 60 110 65 110 72V86C110 93 105 98 98 98H94V110L80 98H58C51 98 46 93 46 86V72C46 65 51 60 58 60Z"
        fill="#fff"
      />
      <path
        className="art-beat"
        d="M78 90C68 83 66 78 68 74C70 70 76 70 78 75C80 70 86 70 88 74C90 78 88 83 78 90Z"
        fill={PINK}
      />
    </g>
  </Art>
);

function Face({
  x,
  y,
  hair,
  top,
  r = 11,
}: {
  x: number;
  y: number;
  hair: string;
  top: string;
  r?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 5} fill={top} />
      <circle cx={x} cy={y - r * 0.35} r={r * 0.78} fill={hair} strokeWidth={2.4} />
      <circle cx={x} cy={y + r * 0.1} r={r * 0.55} fill="#fff" strokeWidth={2.2} />
    </g>
  );
}

/** People joined up, with signals running between them. */
export const NetworkingArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={1} />
    <path className="art-dash" d="M60 60L26 28M60 60L98 34M60 60L24 90M60 60L94 94" stroke={BLUE} />
    <g className="art-bob">
      <Face x={26} y={28} hair={INK} top={PINK} r={9} />
    </g>
    <g className="art-bob art-late">
      <Face x={98} y={34} hair={BLUE} top="#fff" r={8} />
    </g>
    <g className="art-bob art-late">
      <Face x={24} y={92} hair={TEAL} top="#fff" r={8} />
    </g>
    <g className="art-bob">
      <Face x={94} y={94} hair={INK} top={PINK} r={9} />
    </g>
    <Face x={60} y={60} hair={INK} top={TEAL} r={14} />
  </Art>
);

/** A laptop writing its own code. */
export const SkillsArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob />
    <g className="art-spin">
      <path
        d="M96 14L99 20L106 19L107 26L113 29L109 35L113 41L107 44L106 51L99 50L96 56L90 52L84 55L81 49L74 48L76 41L71 36L76 31L75 24L82 23L85 17L91 19Z"
        fill={PINK}
      />
      <circle cx="93" cy="35" r="7" fill="#fff" />
    </g>
    <rect x="20" y="36" width="72" height="52" rx="6" fill={INK} />
    <rect x="26" y="42" width="60" height="40" rx="2" fill="#fff" strokeWidth={2} />
    <path className="art-code" d="M33 52H54" stroke={TEAL} strokeWidth={4} />
    <path
      className="art-code"
      style={{ animationDelay: "0.5s" }}
      d="M40 62H72"
      stroke={PINK}
      strokeWidth={4}
    />
    <path
      className="art-code"
      style={{ animationDelay: "1s" }}
      d="M33 72H62"
      stroke={BLUE}
      strokeWidth={4}
    />
    <path d="M10 90H102L96 101H16Z" fill={TEAL} />
    <path d="M48 95H64" stroke="#fff" />
  </Art>
);

/** President. */
export const CrownArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob />
    <g className="art-bob">
      <path d="M20 44L40 62L60 28L80 62L100 44L92 88H28Z" fill={TEAL} />
      <path d="M28 88H92V98H28Z" fill={BLUE} />
      <circle cx="20" cy="41" r="6" fill={PINK} />
      <circle cx="60" cy="24" r="7" fill={PINK} />
      <circle cx="100" cy="41" r="6" fill={PINK} />
      <path
        className="art-beat"
        d="M60 82C51 75 49 71 51 67C53 64 58 64 60 68C62 64 67 64 69 67C71 71 69 75 60 82Z"
        fill="#fff"
      />
    </g>
    <Sparkle x={96} y={18} />
    <Sparkle x={24} y={20} r={6} />
  </Art>
);

/** Vice president, and awards in the news. */
export const MedalArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={2} />
    <path d="M38 12H56L66 46L50 52Z" fill={PINK} />
    <path d="M82 12H64L54 46L70 52Z" fill={BLUE} />
    <g className="art-sway">
      <circle cx="60" cy="74" r="30" fill={TEAL} />
      <circle cx="60" cy="74" r="22" fill="#fff" strokeWidth={2.4} />
      <path
        className="art-beat"
        d="M60 58L65 68.500L76 70L68 78L70 89L60 83.500L50 89L52 78L44 70L55 68.500Z"
        fill={PINK}
      />
    </g>
    <Sparkle x={100} y={48} />
    <Sparkle x={20} y={56} r={6} />
  </Art>
);

/** Events manager. */
export const CalendarArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={1} />
    <g className="art-sway">
      <rect x="22" y="28" width="76" height="72" rx="10" fill="#fff" />
      <path d="M22 50V38C22 32 26 28 32 28H88C94 28 98 32 98 38V50Z" fill={BLUE} />
      <path d="M40 20V34M80 20V34" strokeWidth={5} />
      {[36, 52, 68, 84].map((x) => (
        <circle key={x} cx={x} cy="61" r="3" fill={TEAL} stroke="none" />
      ))}
      <path
        className="art-beat"
        d="M60 94C46 84 43 78 46 73C49 69 57 69 60 75C63 69 71 69 74 73C77 78 74 84 60 94Z"
        fill={PINK}
      />
    </g>
    <g className="art-confetti" strokeWidth={4}>
      <path d="M12 26L18 32" stroke={PINK} />
      <path d="M104 14L100 22" stroke={TEAL} />
      <path d="M110 40L116 38" stroke={PINK} />
      <path d="M8 52L14 50" stroke={BLUE} />
    </g>
  </Art>
);

/** Treasurer. */
export const PiggyArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={2} fill="#fdeef4" />
    <g className="art-coin">
      <circle cx="58" cy="22" r="11" fill={TEAL} />
      <path d="M58 17V27" stroke="#fff" />
    </g>
    <path d="M38 88V104H50V94M72 94V104H84V86" fill={PINK} />
    <path d="M96 62C104 60 106 52 102 50" />
    <path
      d="M58 44C82 44 98 54 98 70C98 86 82 96 60 96C46 96 36 92 30 84L16 80V64L26 62C28 56 32 52 36 50L34 38L48 45C51 44 54 44 58 44Z"
      fill={PINK}
    />
    <path d="M50 53H70" strokeWidth={4} />
    <circle className="art-blink" cx="38" cy="66" r="3" fill={INK} stroke="none" />
    <path d="M30 78C34 81 38 80 40 78" strokeWidth={2.4} />
    <Sparkle x={98} y={30} />
  </Art>
);

/** Communications and PR. */
export const MegaphoneArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob />
    <g className="art-shout">
      <path d="M34 74L40 100H54L50 72Z" fill={BLUE} />
      <path d="M22 48H46L84 24V90L46 74H22C16 74 12 69 12 61C12 53 16 48 22 48Z" fill={TEAL} />
      <path d="M46 48V74" />
      <path
        d="M84 24C90 24 94 38 94 57C94 76 90 90 84 90C78 90 75 76 75 57C75 38 78 24 84 24Z"
        fill={PINK}
      />
    </g>
    <path className="art-sound" d="M102 44C106 52 106 62 102 70" />
    <path
      className="art-sound"
      style={{ animationDelay: "0.25s" }}
      d="M110 34C118 48 118 66 110 80"
      stroke={BLUE}
    />
  </Art>
);

/** Women's Day flowers. */
export const FlowersArt: Illustration = ({ className }) => {
  const bloom = (x: number, y: number, r: number, fill: string) => (
    <g className="art-sway">
      {[0, 72, 144, 216, 288].map((a) => (
        <circle
          key={a}
          cx={(x + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}
          cy={(y - r * Math.cos((a * Math.PI) / 180)).toFixed(1)}
          r={r * 0.72}
          fill={fill}
          strokeWidth={2.4}
        />
      ))}
      <circle cx={x} cy={y} r={r * 0.55} fill="#fff" strokeWidth={2.4} />
    </g>
  );
  return (
    <Art className={className}>
      <Blob shape={1} />
      <path d="M58 82L34 46M60 82V34M62 82L88 48" stroke={TEAL} strokeWidth={4} />
      {bloom(32, 42, 12, BLUE)}
      {bloom(90, 44, 12, TEAL)}
      {bloom(61, 28, 14, PINK)}
      <path d="M34 72H86L70 110H50Z" fill="#fff" />
      <path d="M43 92H77" stroke={PINK} strokeWidth={6} />
    </Art>
  );
};

/** The news page. */
export const NewspaperArt: Illustration = ({ className }) => (
  <Art className={className}>
    <Blob shape={2} />
    <g className="art-sway">
      <path d="M88 44H102V88C102 95 97 98 93 98H84Z" fill={BLUE} />
      <path d="M18 24H88V90C88 95 90 98 94 98H28C22 98 18 94 18 88Z" fill="#fff" />
      <path d="M28 36H78" stroke={TEAL} strokeWidth={7} />
      <rect x="28" y="50" width="22" height="22" rx="3" fill={PINK} />
      <path className="art-code" d="M58 52H78" stroke={BLUE} />
      <path className="art-code" style={{ animationDelay: "0.4s" }} d="M58 61H78" stroke={BLUE} />
      <path className="art-code" style={{ animationDelay: "0.8s" }} d="M58 70H74" stroke={BLUE} />
      <path className="art-code" style={{ animationDelay: "1.2s" }} d="M28 84H76" stroke={BLUE} />
    </g>
    <Sparkle x={104} y={24} />
  </Art>
);
