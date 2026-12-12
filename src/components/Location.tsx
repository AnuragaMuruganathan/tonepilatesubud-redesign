import { BOOK_URL, EMAIL, MAP_EMBED, MAP_LINK, PHONE, WHATSAPP_URL } from "@/lib/content";
import { Kinetic } from "./Kinetic";
import { ArrowIcon } from "./Header";

const LINES = [
  { label: "Open every day, 07.00–20.00" },
  { label: "Peliatan, Ubud, Bali", href: MAP_LINK },
  { label: EMAIL, href: `mailto:${EMAIL}` },
  { label: `WhatsApp ${PHONE}`, href: WHATSAPP_URL },
];

export function Location() {
  return (
    <section id="location" className="frame frame-last" aria-labelledby="location-title">
      <div className="board grid-cols-1 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div data-reveal className="tile tile-pad tex-swirl on-dark flex flex-col justify-between gap-[clamp(10px,2vh,20px)] text-cream lg:col-span-5">
          <div className="flex flex-col gap-3">
            <Kinetic id="location-title" text="Find our studio and Tone with us" className="t-h2" accent={3} accentClass="text-pink" />
          </div>
          <div className="flex flex-col gap-[clamp(12px,2.4vh,24px)]">
          <ul className="flex flex-col">
            {LINES.map((l) => (
              <li key={l.label} className="border-t border-cream/25 py-[clamp(3px,0.8vh,10px)]">
                {l.href ? (
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener" translate={l.href.startsWith("mailto") ? "no" : undefined} className="transition-colors duration-300 hover:text-pink">
                    {l.label}
                  </a>
                ) : (
                  l.label
                )}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-pink whitespace-nowrap">
              Book a class <ArrowIcon />
            </a>
            <a href={MAP_LINK} target="_blank" rel="noopener" className="btn btn-line btn-line-cream whitespace-nowrap">
              Directions
            </a>
          </div>
          </div>
        </div>

        <div data-reveal data-iris className="tile aspect-[4/3] bg-sand md:aspect-auto md:min-h-[50svh] lg:col-span-7 lg:min-h-0">
          <iframe
            title="Map to Tone Pilates Studio, Peliatan, Ubud"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.25)_saturate(0.85)]"
          />
        </div>

      </div>
    </section>
  );
}
