import { BOOK_URL } from "@/lib/content";
import images from "@/lib/images.json";
import { HeroDeck } from "./HeroDeck";
import { BgVideo } from "./BgVideo";
import { ArrowIcon } from "./Header";

const script = images["script-tone-your-flow"];

/** Hero. Its intro motion is pure CSS (globals.css), so the first paint is never hidden and reverted. */
export function Hero() {
  return (
    <section id="top" className="frame" aria-label="Tone Pilates Studio">
      <div className="board grid-cols-1 md:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        {/* studio reel */}
        <div className="tile h-[58svh] bg-earth md:col-span-5 md:h-auto">
          <div data-hero-media="1" className="absolute inset-0">
            <BgVideo src="/media/reel-1.mp4" poster="/media/reel-1.webp" className="cover" eager />
          </div>
          <div data-hero-copy className="absolute bottom-3 left-3 right-3 sm:right-auto">
            <p className="glass flex items-center gap-3 px-4 py-3 text-cream">
              <span aria-hidden="true" className="spiral-mask w-6 shrink-0 text-pink" />
              <span className="flex flex-col leading-tight">
                <span>Open every day, 07.00–20.00</span>
                <span className="t-small text-cream/80">Peliatan, Ubud, Bali</span>
              </span>
            </p>
          </div>
        </div>

        {/* green swirl paper with the hand-drawn script */}
        <div className="tile tex-swirl on-dark flex flex-col justify-between gap-6 tile-pad text-cream md:col-span-7 lg:col-span-5">
          <span
            data-spin
            aria-hidden="true"
            className="spiral-mask pointer-events-none absolute -bottom-[18%] -right-[22%] w-[70%] text-cream opacity-[0.07]"
          />
          <h1 className="relative max-w-[30ch] text-[length:var(--fs-h3)] leading-snug">Reformer &amp; Cadillac Pilates in Ubud, Bali</h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-script
            src={script.srcs[script.srcs.length - 1].src}
            srcSet={script.srcs.map((s) => `${s.src} ${s.w}w`).join(", ")}
            sizes="(min-width:1024px) 34vw, 86vw"
            width={script.w}
            height={script.h}
            alt="Tone your flow"
            fetchPriority="high"
            className="relative mx-auto h-auto max-h-[44%] w-auto max-w-[92%] object-contain"
          />
          <div data-hero-copy className="relative flex flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-pink">
                Book a class <ArrowIcon />
              </a>
              <a href="#packages" className="btn btn-line btn-line-cream">
                See packages
              </a>
            </div>
          </div>
        </div>

        {/* a small deck of studio photos that slowly shuffles */}
        <div data-hero-card="2" className="relative h-[64svh] md:col-span-12 md:h-[52svh] lg:col-span-2 lg:h-auto">
          <HeroDeck />
        </div>
      </div>
    </section>
  );
}
