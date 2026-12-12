"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BOOK_URL, INSTRUCTORS } from "@/lib/content";
import { Picture } from "./Picture";
import { Kinetic } from "./Kinetic";
import { ArrowIcon } from "./Header";
import { tabKeys } from "@/lib/tabs";

export function Instructors() {
  const [active, setActive] = useState(0);
  const t = INSTRUCTORS[active];

  return (
    <section id="instructors" className="frame band tex-brown on-dark text-cream" aria-labelledby="instructors-title">
      <div className="board grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        {/* portrait: the next one wipes up over the last while it settles from a zoom */}
        <div data-reveal className="tile aspect-[4/5] bg-earth md:aspect-auto md:min-h-[60svh] lg:col-span-4 lg:min-h-0">
          {/* every portrait is loaded up front (invisible), so a wipe never reveals an empty frame */}
          <div aria-hidden="true" className="absolute inset-0 opacity-0">
            {INSTRUCTORS.map((p) => (
              <Picture key={p.name} name={p.image} alt="" sizes="(min-width:1024px) 46vw, (min-width:768px) 50vw, 100vw" className="cover" position="50% 30%" />
            ))}
          </div>
          <AnimatePresence initial={false}>
            <motion.div
              key={t.name}
              className="absolute inset-0 overflow-clip"
              style={{ zIndex: 1 }}
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              // the outgoing portrait drops underneath and stays until the wipe has covered it
              exit={{ zIndex: 0, opacity: 0, transition: { zIndex: { duration: 0 }, opacity: { delay: 0.9, duration: 0.01 } } }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.18, y: "6%" }}
                animate={{ scale: 1, y: "0%" }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <Picture name={t.image} alt={`${t.name}, Pilates instructor at Tone`} sizes="(min-width:1024px) 46vw, (min-width:768px) 50vw, 100vw" className="cover" position="50% 30%" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* names and words, with the instructor at work below */}
        <div className="grid min-h-0 gap-[var(--seam)] lg:col-span-5 lg:grid-rows-[auto_minmax(0,1fr)]">
          <div data-reveal className="flex flex-col gap-[clamp(12px,2.2vh,22px)] py-[var(--pad)] lg:px-2">
            <Kinetic id="instructors-title" text="Guided by expertise, designed for you" className="t-h2" accent={3} accentClass="text-pink" />
            <div role="tablist" aria-label="Instructors" className="flex flex-wrap gap-2">
              {INSTRUCTORS.map((p, i) => (
                <button
                  key={p.name}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="instructor-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => tabKeys(e, i, INSTRUCTORS.length, setActive, "tab")}
                  className={`relative min-h-11 rounded-full border px-4 text-[17px] transition-colors duration-300 ${
                    i === active ? "border-pink text-ink" : "border-cream/40 text-cream hover:border-cream"
                  }`}
                >
                  {i === active && (
                    <motion.span layoutId="instructor-pill" className="absolute inset-[-1px] rounded-full bg-pink" transition={{ type: "spring", bounce: 0.2, duration: 0.55 }} />
                  )}
                  <span className="relative">{p.name}</span>
                </button>
              ))}
            </div>
            <div id="instructor-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="grid">
              {INSTRUCTORS.map((p, i) => (
                <div
                  key={p.name}
                  aria-hidden={i !== active}
                  className={`flex flex-col gap-3 [grid-area:1/1] transition-opacity duration-500 ${i === active ? "opacity-100" : "invisible opacity-0"}`}
                >
                  <ul className="flex flex-wrap gap-x-5 gap-y-1">
                    {p.credentials.map((c) => (
                      <li key={c} className="t-small flex items-center gap-2 text-cream/80">
                        <span aria-hidden="true" className="spiral-mask w-3 text-pink" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div data-reveal className="tile zoom hidden lg:block">
            <Picture name="teacher-reformer" alt="Instructor guiding a member through a Reformer exercise" sizes="42vw" className="cover" position="50% 22%" />
          </div>
        </div>

        {/* team photo + call to action */}
        <div className="grid grid-cols-2 gap-[var(--seam)] md:col-span-2 lg:col-span-3 lg:grid-cols-1 lg:grid-rows-[minmax(0,1fr)_auto]">
          <div data-reveal className="tile zoom aspect-[3/4] lg:aspect-auto">
            <Picture name="team" alt="The Tone Pilates team together in the studio" sizes="(min-width:1024px) 25vw, 50vw" className="cover" position="50% 40%" />
          </div>
          <a
            data-reveal
            href={BOOK_URL}
            target="_blank"
            rel="noopener"
            className="tile tile-pad group flex flex-col justify-between gap-4 bg-pink text-ink transition-colors duration-500 hover:bg-blush"
          >
            <span className="t-h3">Ready to start?</span>
            <span className="flex items-center gap-2 font-bold">
              See the schedule
              <span className="transition-transform duration-300 group-hover:translate-x-1"><ArrowIcon /></span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
