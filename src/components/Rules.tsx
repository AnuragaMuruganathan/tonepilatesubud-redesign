import { RULES, WHATSAPP_URL } from "@/lib/content";
import { Picture } from "./Picture";
import { Kinetic } from "./Kinetic";
import { ArrowIcon } from "./Header";

const TONES = ["bg-sand", "bg-blush", "bg-paper", "bg-sand", "bg-blush"];

export function Rules() {
  return (
    <section id="rules" className="frame" aria-labelledby="rules-title">
      <div className="board grid-cols-1 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div data-reveal className="tile zoom aspect-[16/10] lg:col-span-5 lg:aspect-auto">
          <Picture name="three-friends" alt="Three Tone members in matching activewear" sizes="(min-width:1024px) 42vw, 100vw" className="cover" position="50% 30%" />
        </div>

        <div className="grid min-h-0 gap-[var(--seam)] lg:col-span-7 lg:grid-rows-[auto_minmax(0,1fr)]">
          <div data-reveal className="tile tile-pad bg-paper">
            <Kinetic id="rules-title" text="House rules" className="t-h2 text-brown" accent={1} />
          </div>

          <ul className="grid grid-cols-2 gap-[var(--seam)] lg:grid-cols-3 lg:grid-rows-2">
            {RULES.map((r, i) => (
              <li key={r.title} data-reveal className={`tile tile-pad flex flex-col justify-between gap-4 ${TONES[i]}`}>
                {/* each spiral turns as the section scrolls past */}
                <span data-spin="through" aria-hidden="true" className="spiral-mask w-[clamp(22px,2.2vw,30px)] text-olive" />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[length:clamp(22px,min(2.2vw,3.7vh),36px)] leading-[1.05] text-brown">{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
            <li data-reveal className="tile">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener"
                className="tile-pad group flex h-full flex-col justify-end gap-4 bg-olive text-cream transition-colors duration-500 hover:bg-moss"
              >
                <span className="text-[length:clamp(22px,min(2.2vw,3.7vh),36px)] leading-[1.05]">Questions?</span>
                <span className="flex items-center gap-2 font-bold">
                  Chat on WhatsApp
                  <span className="transition-transform duration-300 group-hover:translate-x-1"><ArrowIcon /></span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
