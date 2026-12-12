import { Picture, imgAttrs } from "./Picture";
import { BgVideo } from "./BgVideo";
import { Kinetic } from "./Kinetic";

const PILLARS = [
  { word: "Move", fig: "fig-move", tex: "tex-brown" },
  { word: "Breathe", fig: "fig-breathe", tex: "tex-mustard" },
  { word: "Grow", fig: "fig-grow", tex: "tex-green" },
] as const;

export function Experience() {
  return (
    <section id="experience" className="frame" aria-labelledby="experience-title">
      <div className="board grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div className="grid min-h-0 gap-[var(--seam)] lg:col-span-4 lg:grid-rows-[auto_minmax(0,1fr)]">
          <div data-reveal className="tile tile-pad flex flex-col bg-paper">
            <Kinetic id="experience-title" text="True strength comes from within" className="t-h2 text-brown" accent={1} />
          </div>
          <div data-reveal className="tile hidden bg-earth lg:block">
            <BgVideo src="/media/reel-3.mp4" poster="/media/reel-3.webp" className="cover" />
          </div>
        </div>

        <div className="grid min-h-0 grid-cols-1 gap-[var(--seam)] sm:grid-cols-3 lg:col-span-8 lg:grid-rows-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div data-reveal data-scrub="window" className="tile zoom aspect-[4/3] sm:col-span-3 lg:aspect-auto">
            <Picture
              name="studio"
              alt="The Tone studio with Reformer beds, wooden shelves and warm lights"
              sizes="(min-width:1024px) 66vw, 100vw"
              className="cover"
              position="50% 62%"
            />
          </div>
          {PILLARS.map((p, i) => (
            <div key={p.word} data-reveal data-scrub="rise" data-i={i} className={`tile group ${p.tex} on-dark flex min-h-[260px] flex-col justify-end text-cream lg:min-h-0`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...imgAttrs(p.fig)}
                sizes="(min-width:1024px) 9vw, 28vw"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute right-[9%] top-[10%] h-[40%] w-auto max-w-none object-contain opacity-90 transition-transform duration-700 ease-[var(--ease-out)] group-hover:-translate-y-1.5"
              />
              <h3 className="t-h2 relative p-[var(--pad)] leading-none">{p.word}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
