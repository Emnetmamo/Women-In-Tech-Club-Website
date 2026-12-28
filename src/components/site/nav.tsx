import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { CMU_AFRICA_URL, MENU } from "@/lib/links";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link to="/" hash="top" className="flex items-center gap-3">
          <img
            src="/brand/wit-logo.png"
            alt="Women in Tech Club"
            className="h-10 w-auto"
            width={501}
            height={315}
          />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {MENU.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={"hash" in link ? link.hash : ""}
              activeOptions={{ includeHash: true }}
              className="wit-nav-link text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={CMU_AFRICA_URL}
            target="_blank"
            rel="noreferrer"
            className="wit-nav-link inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
          >
            CMU-Africa
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Link
            to="/"
            hash="contact"
            className="wit-gradient wit-shine rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-transform hover:-translate-y-0.5"
          >
            Join Our Community
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-foreground lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border/70 bg-background/95 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
            {MENU.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                hash={"hash" in link ? link.hash : ""}
                activeOptions={{ includeHash: true }}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={CMU_AFRICA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
            >
              CMU-Africa website
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/"
              hash="contact"
              onClick={() => setOpen(false)}
              className="wit-gradient mt-2 rounded-full px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Join Our Community
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
