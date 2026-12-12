"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BOARDS, BOOK_URL, FIRST_FLOW, type Board } from "@/lib/content";
import { Picture, imgAttrs } from "./Picture";
import { Kinetic } from "./Kinetic";
import { ArrowIcon } from "./Header";
import { tabKeys } from "@/lib/tabs";

const [group, reformer, cadillac] = BOARDS;
const PLANS: { label: string; boards: Board[] }[] = [
  { label: "Group", boards: group },
  { label: "Duet", boards: [reformer[0]] },
  { label: "Private", boards: [reformer[1]] },
  { label: "Cadillac", boards: cadillac },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Rows({ rows, animated = false }: { rows: Board["rows"]; animated?: boolean }) {
  return (
    <ul className="nums flex flex-1 flex-col lg:justify-evenly">
      {rows.map((r, i) => (
        <motion.li
          key={r.qty}
          className="flex items-end gap-3 py-[clamp(2px,0.6vh,6px)]"
          // price lines slide in from the left, one after another, when a plan opens
          initial={animated ? { opacity: 0, x: -18, filter: "blur(6px)" } : false}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: EASE, delay: animated ? 0.12 + i * 0.06 : 0 }}
        >
          <span className="shrink-0">{r.qty}</span>
          <span className="dots mb-[0.4em] flex-1" aria-hidden="true" />
          <span className="flex shrink-0 items-baseline gap-2">
            {r.was && (
              <s className="t-small opacity-60">
                <span className="sr-only">Was </span>
                {r.was}
              </s>
            )}
            <strong className="text-[length:var(--fs-h3)] leading-none">
              {r.was && <span className="sr-only">now </span>}
              {r.price}
            </strong>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

export function Packages() {
  const [plan, setPlan] = useState(0);
  const boards = PLANS[plan].boards;

  return (
    <section id="packages" className="frame" aria-labelledby="packages-title">
      <div className="board grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        {/* heading + first time offer */}
        <div className="grid min-h-0 gap-[var(--seam)] lg:col-span-4 lg:grid-rows-[auto_minmax(0,1fr)]">
          <div data-reveal className="tile tile-pad flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 bg-sand">
            <Kinetic id="packages-title" text="Packages" className="t-h2 text-brown" />
            <p className="t-small text-ink/70">Prices in IDR</p>
          </div>
          <article data-reveal className="tile tile-pad flex flex-col gap-3 bg-gradient-to-b from-pink to-blush">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...imgAttrs("script-first-flow")} sizes="280px" alt="The first flow" loading="lazy" decoding="async" className="h-auto w-[78%] max-w-[280px]" />
            <Rows rows={FIRST_FLOW} />
            <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-line btn-line-ink self-start">
              Book your first class <ArrowIcon />
            </a>
          </article>
        </div>

        <div data-reveal className="tile zoom aspect-[16/10] lg:col-span-3 lg:aspect-auto">
          <Picture name="duo-reformer" alt="Two members training on Reformers" sizes="(min-width:1024px) 42vw, (min-width:768px) 50vw, 100vw" className="cover" position="50% 45%" />
        </div>

        {/* one price board with a plan switcher, instead of five boards side by side */}
        <div data-reveal className="tile tile-pad flex flex-col gap-[clamp(12px,2vh,22px)] bg-paper md:col-span-2 lg:col-span-5">
          <div role="tablist" aria-label="Package type" className="flex gap-1 self-start rounded-full bg-sand p-1">
            {PLANS.map((p, i) => (
              <button
                key={p.label}
                role="tab"
                id={`plan-tab-${i}`}
                aria-selected={plan === i}
                aria-controls="plan-panel"
                tabIndex={plan === i ? 0 : -1}
                onClick={() => setPlan(i)}
                onKeyDown={(e) => tabKeys(e, i, PLANS.length, setPlan, "plan-tab")}
                className={`relative min-h-11 rounded-full px-[clamp(12px,1.2vw,18px)] text-[16px] transition-colors duration-300 ${plan === i ? "" : "hover:bg-cream"}`}
              >
                {plan === i && (
                  <motion.span layoutId="plan-pill" className="absolute inset-0 rounded-full bg-olive" transition={{ type: "spring", bounce: 0.2, duration: 0.55 }} />
                )}
                <span className={`relative transition-colors duration-300 ${plan === i ? "text-cream" : "text-ink"}`}>{p.label}</span>
              </button>
            ))}
          </div>

          <div id="plan-panel" role="tabpanel" aria-labelledby={`plan-tab-${plan}`} className="relative flex min-h-0 flex-1 flex-col">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={plan}
                className="flex min-h-0 flex-1 flex-col gap-[clamp(10px,2vh,22px)]"
                exit={{ opacity: 0, x: 18, filter: "blur(6px)", transition: { duration: 0.22 } }}
              >
                {boards.map((b) => (
                  <div key={b.title + (b.level ?? "")} className="flex min-h-0 flex-1 flex-col gap-1">
                    <motion.div
                      className="flex items-baseline justify-between gap-4 border-b border-ink/15 pb-[clamp(6px,1.2vh,12px)]"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <h3 className="t-h3 text-brown">{b.title}</h3>
                      {b.level && <p className="t-small text-olive">{b.level}</p>}
                    </motion.div>
                    <Rows rows={b.rows} animated />
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
