import {
  Building2,
  Cloud,
  Gift,
  Globe,
  Handshake,
  Heart,
  Link2,
  MapPin,
  Puzzle,
  Share2,
  Smartphone,
  Sprout,
} from "lucide-react";
import { FloatingIcons } from "./floating-icons";
import { SectionHeading } from "./section-heading";

const PARTNERS = [
  { name: "Africa's Talking", src: "/partners/africas-talking.png" },
  { name: "Check Me", src: "/partners/checkme.png" },
  { name: "SWIS Africa", src: "/partners/swis-africa.png" },
  { name: "Ministry of ICT and Innovation", src: "/partners/ministry-ict.png" },
  { name: "Umurava", src: "/partners/umurava.png" },
  { name: "Women Techmakers", src: "/partners/women-techmakers.png" },
  { name: "Women in Tech Rwanda", src: "/partners/women-in-tech-rwanda.png" },
  { name: "GDG", src: "/partners/gdg.png" },
  { name: "Vertland Africa Limited", src: "/partners/vertland.png" },
  { name: "Future Africa Leaders Foundation", src: "/partners/future-africa-leaders.png" },
];

function PartnerList({ copy = false }: { copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy || undefined}
      className={`wit-marquee-group flex shrink-0 gap-6 pr-6 ${copy ? "wit-marquee-copy" : ""}`}
    >
      {PARTNERS.map((partner) => (
        <li
          key={partner.name}
          className="group flex w-56 shrink-0 flex-col items-center justify-between gap-4 rounded-3xl border border-blush bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-2 hover:scale-105"
        >
          <div className="grid h-28 w-full place-items-center">
            <img
              src={partner.src}
              alt=""
              className="max-h-24 max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>
          <p className="text-center text-sm font-medium leading-snug text-foreground">
            {partner.name}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function Partners() {
  return (
    <section
      id="partners"
      className="relative overflow-hidden bg-blush-soft pb-12 pt-24 md:pb-16 md:pt-32"
    >
      <FloatingIcons
        icons={[
          Handshake,
          Globe,
          Link2,
          Heart,
          Puzzle,
          Building2,
          Share2,
          Cloud,
          Smartphone,
          Gift,
          MapPin,
          Sprout,
        ]}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Partners"
          title="We build this together"
          Icon={Handshake}
          intro="Organizations, institutions, and communities that support our events and open doors for our members."
        />
      </div>

      {/* The list appears twice so the loop has no visible seam. */}
      <div className="wit-marquee relative mt-10 flex pb-20 pt-10">
        <PartnerList />
        <PartnerList copy />
      </div>
    </section>
  );
}
