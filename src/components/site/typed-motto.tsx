import { useEffect, useState } from "react";

const MOTTO = "She Leads.\nShe Builds.\nShe Transforms.";
const TYPE_MS = 95;
const DELETE_MS = 42;
const LINE_PAUSE_MS = 500;
const HOLD_FULL_MS = 2600;
const HOLD_EMPTY_MS = 600;

/** Types the motto, deletes it letter by letter, and starts again. */
export function TypedMotto() {
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const atEnd = deleting ? length === 0 : length === MOTTO.length;
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (atEnd) delay = deleting ? HOLD_EMPTY_MS : HOLD_FULL_MS;
    else if (!deleting && MOTTO[length] === "\n") delay = LINE_PAUSE_MS;

    const timer = window.setTimeout(() => {
      if (atEnd) setDeleting(!deleting);
      else setLength(length + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [reduced, deleting, length]);

  return (
    <h1 className="text-[2.6rem] font-semibold leading-[1.14] tracking-tight sm:text-6xl lg:text-[4.25rem]">
      <span className="sr-only">She Leads. She Builds. She Transforms.</span>
      <span aria-hidden="true" className="grid whitespace-pre-line">
        {/* Holds the full height so the page doesn't jump while the motto types. */}
        <span className="invisible col-start-1 row-start-1">{MOTTO}</span>
        <span className="col-start-1 row-start-1">
          <span className="wit-gradient-text">{reduced ? MOTTO : MOTTO.slice(0, length)}</span>
          <span className="wit-caret" />
        </span>
      </span>
    </h1>
  );
}
