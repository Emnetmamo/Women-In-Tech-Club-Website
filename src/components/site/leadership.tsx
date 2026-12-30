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
  UserRound,
  Users,
  Zap,
} from "lucide-react";
import { FloatingIcons } from "./floating-icons";
import {
  CalendarArt,
  CrownArt,
  MedalArt,
  MegaphoneArt,
  PiggyArt,
  type Illustration,
} from "./illustrations";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type Member = {
  name: string;
  role: string;
  /** The animated drawing on the tag at the top of the photo. */
  Art: Illustration;
  /** Arranges the wide-screen row: the president in the middle, everyone else to the sides. */
  place: string;
  /** Put the picture in public/team/ and add its path here, such as "/team/promise.webp". */
  photo?: string;
};

const MEMBERS: Member[] = [
  {
    name: "Ineza Promise Izere",
    role: "President",
    photo: "/team/promise.webp",
    Art: CrownArt,
    place: "lg:order-3",
  },
  {
    name: "Nionou dite Fadimata Diallo",
    role: "Vice-President",
    photo: "/team/fadimata.webp",
    Art: MedalArt,
    place: "lg:order-2 lg:translate-y-8",
  },
  {
    name: "Uwimbabazi Keza",
    role: "Communications & PR",
    photo: "/team/keza.webp",
    Art: MegaphoneArt,
    place: "lg:order-4 lg:translate-y-8",
  },
  {
    name: "Orimadegun Hameedah",
    role: "Treasurer",
    photo: "/team/hameedah.webp",
    Art: PiggyArt,
    place: "lg:order-1 lg:translate-y-16",
  },
  {
    name: "Emnet Mamo Kibret",
    role: "Event Planner",
    photo: "/team/emnet.webp",
    Art: CalendarArt,
    place: "lg:order-5 lg:translate-y-16",
  },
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
          intro="The students who keep WiT running."
        />

        <div className="wit-committee mt-16 flex flex-wrap justify-center gap-6 lg:flex-nowrap lg:gap-5 lg:pb-16">
          {MEMBERS.map(({ name, role, Art, place, photo }, i) => (
            <Reveal
              key={role}
              delay={i * 90}
              className={`w-full sm:w-[calc(50%-0.75rem)] lg:w-1/5 ${place}`}
            >
              <article
                tabIndex={0}
                aria-label={`${name}, ${role}`}
                className="wit-leader-card relative flex h-full flex-col items-center overflow-hidden rounded-3xl border border-blush bg-white px-4 pb-7 pt-12 text-center shadow-soft"
              >
                <div className="relative w-full max-w-44">
                  <div className="grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-blush-soft via-blush to-logo-teal/25">
                    {photo ? (
                      <img
                        src={photo}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound
                        className="h-20 w-20 text-primary/40"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <span className="wit-leader-avatar absolute -left-3 -top-8 grid h-16 w-16 place-items-center rounded-full border-2 border-blush bg-white shadow-soft">
                    <Art className="h-12 w-12" />
                  </span>
                </div>
                <h3 className="relative mt-5 text-xl font-semibold leading-snug lg:text-lg xl:text-xl">
                  {name}
                </h3>
                <p className="relative mt-2 text-sm opacity-80 lg:text-[0.8125rem] xl:text-sm">
                  {role}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
