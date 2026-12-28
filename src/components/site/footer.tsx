import { Link } from "@tanstack/react-router";
import { CMU_AFRICA_URL, MENU } from "@/lib/links";

export function Footer() {
  return (
    <footer className="wit-gradient text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-12 text-center md:flex-row md:justify-between md:text-left">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <span className="rounded-2xl bg-white px-4 py-3">
            <img src="/brand/wit-logo.png" alt="Women in Tech Club" className="h-9 w-auto" />
          </span>
          <p className="text-sm text-white">
            Women in Tech Club ·{" "}
            <a
              href={CMU_AFRICA_URL}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-blush underline-offset-4 transition-colors hover:text-blush"
            >
              Carnegie Mellon University Africa
            </a>
            , Kigali
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-7 gap-y-2">
          {MENU.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              hash={"hash" in link ? link.hash : ""}
              activeOptions={{ includeHash: true }}
              className="text-sm font-medium text-white transition-colors hover:text-blush"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
