import {
  Award,
  BadgeCheck,
  Flag,
  Gem,
  Heart,
  Medal,
  PartyPopper,
  Smile,
  Sparkles,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { FloatingIcons } from "./floating-icons";
import { CalendarArt, CrownArt, MedalArt, MegaphoneArt, PiggyArt } from "./illustrations";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

// `place` arranges the wide-screen row: the president in the middle, everyone else to the sides.
const ROLES = [
  { name: "President", Art: CrownArt, place: "lg:order-3" },
  { name: "Vice President", Art: MedalArt, place: "lg:order-2 lg:mt-8" },
  { name: "Events Manager", Art: CalendarArt, place: "lg:order-4 lg:mt-8" },
  { name: "Treasurer", Art: PiggyArt, place: "lg:order-1 lg:mt-16" },
  { name: "Communications & PR", Art: MegaphoneArt, place: "lg:order-5 lg:mt-16" },
];

export function Leadership() {
  return (
    <section id="leadership" className="relative overflow-hidden py-24 md:py-32">
      <FloatingIcons
        icons={[
          Star,
          Sparkles,
          Heart,
          Trophy,
          Gem,
          Zap,
          Medal,
          Award,
          Flag,
          Smile,
          BadgeCheck,
          PartyPopper,
        ]}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Leadership"
          title="The committee behind the club"
          Icon={Users}
          intro="The students who keep WiT running. Profiles are being confirmed and will appear here soon."
        />

        <div className="wit-committee mt-16 flex flex-wrap justify-center gap-6 lg:flex-nowrap lg:items-start lg:gap-5">
          {ROLES.map((role, i) => (
            <Reveal
              key={role.name}
              delay={i * 90}
              className={`w-full sm:w-[calc(50%-0.75rem)] lg:w-1/5 ${role.place}`}
            >
              <article
                tabIndex={0}
                aria-label={role.name}
                className="wit-leader-card relative flex h-full min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-blush bg-white px-4 py-8 text-center shadow-soft"
              >
                <role.Art className="wit-leader-avatar h-32 w-32" />
                <h3 className="relative mt-5 text-xl font-semibold leading-snug">{role.name}</h3>
                <p className="relative mt-2 text-sm opacity-80">Name coming soon</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
