import { BOOK_URL, FORMATS } from "@/lib/content";
import { Picture, imgAttrs } from "./Picture";
import { Kinetic } from "./Kinetic";
import { ArrowIcon } from "./Header";


export function Classes() {
  return (
    <section id="classes" className="frame band tex-green on-dark text-cream" aria-labelledby="classes-title">
      <div className="board grid-cols-1 md:grid-cols-3 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div className="grid min-h-0 gap-[var(--seam)] md:col-span-3 lg:col-span-3 lg:grid-rows-[auto_minmax(0,1fr)]">
          <div data-reveal className="flex flex-col justify-end gap-4 pb-[var(--pad)] pt-2 lg:pr-[var(--pad)]">
            <Kinetic id="classes-title" text="Classes that meet you where you are" className="t-h2" accent={3} accentClass="text-pink" />
            <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-pink self-start">
              Book a class <ArrowIcon />
            </a>
          </div>
          <div data-reveal className="tile zoom hidden lg:block">
            <Picture name="bridge-reformer" alt="Bridge exercise on the Reformer" sizes="25vw" className="cover" position="50% 50%" />
          </div>
        </div>

        {FORMATS.map((f, i) => (
          <article
            key={f.key}
            data-fan
            data-scrub="fan"
            data-i={i}
            className="tile zoom group relative aspect-[4/5] bg-earth text-cream md:aspect-[3/4] lg:col-span-3 lg:aspect-auto"
          >
            <Picture name={f.image} alt={`${f.title} Pilates class at Tone`} sizes="(min-width:1024px) 34vw, (min-width:768px) 33vw, 100vw" className="cover" position="50% 30%" />
            <div className="glass absolute inset-x-[clamp(8px,0.8vw,12px)] bottom-[clamp(8px,0.8vw,12px)] flex items-center justify-between gap-3 p-[clamp(14px,1.4vw,22px)]">
              <h3 className="t-h2 leading-none">{f.title}</h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...imgAttrs(f.figure)}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="h-[clamp(34px,5.4vh,52px)] w-auto max-w-none shrink-0 opacity-95 transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-1"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
