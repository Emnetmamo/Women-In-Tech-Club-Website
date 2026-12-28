import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Atom,
  Braces,
  CodeXml,
  Cpu,
  GraduationCap,
  Laptop,
  Lightbulb,
  Rocket,
  Sparkles,
  Star,
  Terminal,
  Wifi,
  Zap,
  Bot,
  Database,
  Globe,
  Heart,
  MousePointer2,
  Satellite,
} from "lucide-react";

import { CMU_AFRICA_URL } from "@/lib/links";
import { FloatingIcons } from "./floating-icons";
import { Reveal } from "./reveal";
import { TypedMotto } from "./typed-motto";

const ORBIT_ICONS = [CodeXml, Lightbulb, Laptop, Rocket, Cpu, Wifi];

/** Where an icon sits on the ring, as a share of the circle's box. */
function orbitPosition(index: number): CSSProperties {
  const angle = (index / ORBIT_ICONS.length) * 2 * Math.PI - Math.PI / 2;
  return {
    left: `${(50 + 43 * Math.cos(angle)).toFixed(2)}%`,
    top: `${(50 + 43 * Math.sin(angle)).toFixed(2)}%`,
  };
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40">
      <div
        className="wit-blob wit-float -right-32 -top-28 h-[34rem] w-[34rem] bg-blush/80"
        aria-hidden="true"
      />
      <div
        className="wit-blob wit-float-slow bottom-28 -left-28 h-[22rem] w-[22rem] bg-logo-teal/25"
        aria-hidden="true"
      />
      <div
        className="wit-dots absolute left-1/2 top-44 h-56 w-56 -translate-x-1/2 text-primary/25"
        aria-hidden="true"
      />

      <FloatingIcons
        pageTop
        icons={[
          Braces,
          Star,
          Terminal,
          Atom,
          Sparkles,
          Zap,
          Heart,
          Bot,
          Globe,
          Database,
          MousePointer2,
          Satellite,
        ]}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <TypedMotto />

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            A student-led community at{" "}
            <a
              href={CMU_AFRICA_URL}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary underline decoration-blush-deep decoration-2 underline-offset-4 transition-colors hover:decoration-primary"
            >
              Carnegie Mellon University Africa
            </a>
            , where women and allies grow in tech together.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="wit-gradient wit-shine group inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lift transition-transform duration-300 hover:-translate-y-1"
            >
              Join Our Community
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={CMU_AFRICA_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-blush bg-white px-7 py-4 text-base font-semibold text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-blush-soft"
            >
              <GraduationCap
                className="h-5 w-5 transition-transform duration-300 group-hover:-rotate-12"
                aria-hidden="true"
              />
              Visit CMU-Africa
            </a>
          </div>
        </Reveal>

        <Reveal delay={160} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div
              className="wit-halo absolute inset-[7%] rounded-full bg-blush/70"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 rounded-full bg-linear-to-br from-blush-soft via-blush to-logo-teal/25"
              aria-hidden="true"
            />
            <div className="absolute inset-[16%] rounded-full bg-white shadow-soft" />
            <div className="absolute inset-0 grid place-items-center">
              <img
                src="/brand/wit-logo.png"
                alt="Women in Tech Club logo"
                className="w-[48%]"
                width={501}
                height={315}
              />
            </div>

            <div className="wit-orbit absolute inset-0" aria-hidden="true">
              <div className="absolute inset-[7%] rounded-full border-2 border-dashed border-primary/35" />
              {ORBIT_ICONS.map((Icon, i) => (
                <span
                  key={i}
                  style={orbitPosition(i)}
                  className={`wit-orbit-icon absolute grid h-12 w-12 place-items-center rounded-full shadow-soft sm:h-14 sm:w-14 ${
                    i % 2 ? "bg-white text-primary" : "wit-gradient text-white"
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
