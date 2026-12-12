"use client";

import { useEffect, useState } from "react";
import { LEVELS } from "@/lib/content";
import { Picture } from "./Picture";
import { Kinetic } from "./Kinetic";

// Where each photo is cropped, so the narrow closed strips still show the movement.
const FOCUS: Record<string, string> = {
  "pink-stretch": "55% 50%",
  "bw-hands": "38% 62%",
  "pink-ring": "50% 45%",
  "bw-bridge": "40% 45%",
  "pink-silhouette": "62% 50%",
};

export function Levels() {
  const [active, setActive] = useState(0);
  // Strips only open and close on desktop; on phones every panel is always shown.
  const [isLg, setIsLg] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    const sync = () => setIsLg(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section id="levels" className="frame" aria-labelledby="levels-title">
      <div className="board grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div className="grid min-h-0 gap-[var(--seam)] lg:col-span-3 lg:grid-rows-[auto_minmax(0,1fr)]">
          <div data-reveal className="tile tile-pad flex flex-col bg-blush">
            <Kinetic id="levels-title" text="Find your level" className="t-h2 text-brown" accent={1} />
          </div>
          <div data-reveal className="tile zoom hidden lg:block">
            <Picture name="ball-smile" alt="Member smiling during a ball exercise" sizes="34vw" className="cover" position="50% 35%" />
          </div>
        </div>

        {/* Desktop: strips that open on hover, focus or tap. Phones: a swipeable row. */}
        <ul className="no-scrollbar flex snap-x snap-mandatory gap-[var(--seam)] overflow-x-auto lg:col-span-9 lg:overflow-visible">
          {LEVELS.map((l, i) => {
            const on = i === active;
            return (
              <li
                key={l.name}
                data-reveal
                onMouseEnter={() => setActive(i)}
                className={`tile flex w-[82vw] shrink-0 snap-start flex-col bg-paper transition-[flex-grow] duration-700 ease-[var(--ease-out)] sm:w-[46vw] lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 ${
                  on ? "lg:grow-[5]" : "lg:grow"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-expanded={isLg ? on : undefined}
                  aria-controls={isLg ? `level-${i}` : undefined}
                  aria-label={`${l.name} class`}
                  className="tile relative aspect-[4/3] w-full shrink-0 lg:aspect-auto lg:min-h-0 lg:flex-1"
                >
                  <Picture name={l.image} alt="" sizes="(min-width:1024px) 45vw, 82vw" className="cover" position={FOCUS[l.image]} />
                  {/* collapsed strips: a soft wash and the class name, read bottom to top */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-ink/65 via-ink/15 to-transparent transition-opacity duration-700 lg:block ${
                      on ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-[var(--pad)] left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap text-[length:var(--fs-h3)] leading-none text-cream [writing-mode:vertical-rl] transition-opacity duration-500 lg:block ${
                      on ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {l.name}
                  </span>
                </button>
                <div id={`level-${i}`} className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 p-[var(--pad)] ${on ? "lg:animate-[fade-in_0.5s_0.3s_both]" : "lg:hidden"}`}>
                  <h3 className="t-h2 leading-none text-brown">{l.name}</h3>
                  <p className="t-small text-olive">{l.note}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
