import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { FloatingIcons } from "./floating-icons";
import { DiscussionArt, MissionArt, NetworkingArt, SkillsArt, VisionArt } from "./illustrations";
import {
  Atom,
  Binary,
  Bot,
  BrainCircuit,
  CodeXml,
  Database,
  GitBranch,
  Globe,
  Laptop,
  Lightbulb,
  Rocket,
  Target,
  Terminal,
} from "lucide-react";

const PILLARS = [
  {
    title: "Discussion",
    Art: DiscussionArt,
    body: "A space to talk openly about tech, study, and the paths we want to take.",
  },
  {
    title: "Networking",
    Art: NetworkingArt,
    body: "Connections with students, staff, alumni, and partners across the ecosystem.",
  },
  {
    title: "Skill development",
    Art: SkillsArt,
    body: "Workshops, webinars, and events that build confidence and capability.",
  },
];

export function Purpose() {
  return (
    <section id="purpose" className="relative overflow-hidden py-24 md:py-32">
      <FloatingIcons
        icons={[
          Binary,
          Rocket,
          CodeXml,
          Atom,
          Lightbulb,
          Bot,
          Terminal,
          BrainCircuit,
          Laptop,
          Globe,
          Database,
          GitBranch,
        ]}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Purpose"
          title="A force for good in tech"
          Icon={Target}
          intro="We exist to empower women to become leaders and innovators in the tech industry, to break down barriers, and to actively shape the future of technology."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="wit-feature-card h-full rounded-3xl border border-blush bg-white p-9 shadow-soft">
              <MissionArt className="wit-feature-icon mb-6 h-32 w-32" />
              <h3 className="text-2xl font-semibold text-primary">Mission</h3>
              <p className="mt-4 text-lg leading-relaxed text-foreground/85">
                To be a force for good where women and allies can meet to advance tech together.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We foster a supportive community for women and allies in technology, and create
                opportunities for discussion, networking, and skill development.
              </p>
            </article>
          </Reveal>

          <Reveal delay={120}>
            <article className="wit-feature-card h-full rounded-3xl bg-linear-to-br from-blush-soft to-blush p-9">
              <VisionArt className="wit-feature-icon mb-6 h-32 w-32" />
              <h3 className="text-2xl font-semibold text-primary">Vision</h3>
              <p className="mt-4 text-lg leading-relaxed text-foreground/85">
                Empower women in technology and their allies with access to industry opportunities,
                developer-focused events, and platforms for leadership and professional growth.
              </p>
            </article>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 110}>
              <article className="wit-feature-card h-full rounded-3xl border border-blush bg-white p-7">
                <pillar.Art className="wit-feature-icon mb-5 h-28 w-28" />
                <h3 className="text-lg font-semibold text-foreground">{pillar.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
