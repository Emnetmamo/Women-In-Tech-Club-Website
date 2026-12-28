import { useState, type FormEvent } from "react";
import {
  AtSign,
  Bell,
  Check,
  CircleAlert,
  Coffee,
  Hand,
  Headphones,
  Heart,
  Inbox,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircleHeart,
  Phone,
  Send,
  Smile,
  Sparkles,
  Star,
  Twitter,
} from "lucide-react";
import { CMU_AFRICA_URL } from "@/lib/links";
import { CLUB_EMAIL, sendContactMessage } from "@/lib/contact";
import { FloatingIcons } from "./floating-icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const SOCIALS = [
  {
    label: "Instagram",
    handle: "@womenintechcmuafrica",
    href: "https://www.instagram.com/womenintechcmuafrica/",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    handle: "Women in Tech Club CMU-Africa",
    href: "https://www.linkedin.com/company/women-in-technology-club-cmu-africa",
    Icon: Linkedin,
  },
  {
    label: "X",
    handle: "@CMUAfricaWiT",
    href: "https://x.com/CMUAfricaWiT",
    Icon: Twitter,
  },
];

type Status = "idle" | "sending" | "sent" | "email-app" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const botcheck = new FormData(event.currentTarget).has("botcheck");

    setStatus("sending");
    try {
      const result = await sendContactMessage(
        { name: form.name.trim(), email: form.email.trim(), message: form.message.trim() },
        botcheck,
      );
      // Keep the text when the email app takes over: the visitor may still need it.
      if (result === "sent") setForm({ name: "", email: "", message: "" });
      setStatus(result);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-blush-soft py-24 md:py-32">
      <div className="wit-blob -left-28 bottom-10 h-96 w-96 bg-logo-teal/20" aria-hidden="true" />

      <FloatingIcons
        icons={[
          Mail,
          Smile,
          Coffee,
          Heart,
          AtSign,
          Hand,
          Bell,
          Sparkles,
          Phone,
          Star,
          Headphones,
          Inbox,
        ]}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact Us"
          title="Come say hello"
          Icon={MessageCircleHeart}
          intro="Tell us who you are and what you'd like to be part of. We read every message."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border/70 bg-card p-8 shadow-soft sm:p-10"
            >
              {/* Hidden from people; bots that tick it are filtered out as spam. */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={200}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/25"
                  />
                </div>

                <div className="sm:col-span-1">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={200}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/25"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    maxLength={4000}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="What would you like to know, or how would you like to get involved?"
                    className="mt-2 w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/25"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 wit-gradient wit-shine group rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  {status === "sending" ? null : (
                    <Send
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      aria-hidden="true"
                    />
                  )}
                </button>

                {status === "sent" ? (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Thank you! Your message is on its way to the club.
                  </p>
                ) : null}

                {status === "email-app" ? (
                  <p role="status" className="text-sm font-medium text-primary">
                    Your email app should open with the message ready. Press send there, or write to{" "}
                    {CLUB_EMAIL}.
                  </p>
                ) : null}

                {status === "error" ? (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-foreground"
                  >
                    <CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Something went wrong. Please try again, or email us directly.
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>

          <Reveal delay={140}>
            <div className="flex h-full flex-col gap-5">
              <div className="rounded-3xl bg-linear-to-br from-blush to-white p-8">
                <h3 className="text-xl font-semibold text-primary">Reach the club</h3>
                <ul className="mt-6 space-y-5">
                  <li>
                    <a
                      href={`mailto:${CLUB_EMAIL}`}
                      className="group flex items-start gap-4 text-foreground"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                        <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-medium text-muted-foreground">
                          Email
                        </span>
                        <span className="break-all font-medium group-hover:text-primary">
                          {CLUB_EMAIL}
                        </span>
                      </span>
                    </a>
                  </li>
                  {SOCIALS.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-4 text-foreground"
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                          <social.Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-sm font-medium text-muted-foreground">
                            {social.label}
                          </span>
                          <span className="font-medium group-hover:text-primary">
                            {social.handle}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="group flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-muted-foreground">
                        Where we are
                      </span>
                      <a
                        href={CMU_AFRICA_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary"
                      >
                        Carnegie Mellon University Africa, Kigali ↗
                      </a>
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-border/70 bg-card p-8 shadow-soft">
                <p className="leading-relaxed text-muted-foreground">
                  Prefer to write to us directly? Send an email and we'll get back to you.
                </p>
                <a
                  href={`mailto:${CLUB_EMAIL}`}
                  className="mt-5 inline-flex rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  Email the club
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
