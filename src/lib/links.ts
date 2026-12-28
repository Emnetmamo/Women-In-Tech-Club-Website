export const CMU_AFRICA_URL = "https://africa.engineering.cmu.edu/";

/** The menu, shared by the header and the footer. `hash` jumps to a section of the home page. */
export const MENU = [
  { to: "/", hash: "purpose", label: "Our Purpose" },
  { to: "/", hash: "partners", label: "Our Partners" },
  { to: "/", hash: "leadership", label: "Our Leadership" },
  { to: "/news", label: "News" },
  { to: "/", hash: "contact", label: "Contact Us" },
] as const;
