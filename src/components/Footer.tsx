"use client";

import { useEffect, useRef } from "react";
import { BOOK_URL, EMAIL, INSTAGRAM_URL, NAV, TIKTOK_URL, WHATSAPP_URL } from "@/lib/content";
import { ArrowIcon } from "./Header";

export function Footer({ year }: { year: number }) {
  const ref = useRef<HTMLElement>(null);

  // Keep --footer-h equal to the real footer height so the last section + footer fill one screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty("--footer-h", `${Math.round(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <footer ref={ref} className="px-[var(--gutter)] pb-[var(--gutter)] pt-0">
      <div className="tex-brown on-dark flex flex-col rounded-[var(--radius)] gap-[clamp(14px,2.4vh,24px)] px-[var(--pad)] py-[clamp(18px,3vh,28px)] text-cream">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <a href="#top" aria-label="Tone Pilates Studio, back to top" className="text-cream transition-opacity duration-300 hover:opacity-75">
            <span className="logo-mask h-[46px]" />
          </a>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-[clamp(16px,2.2vw,36px)] gap-y-2">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-[length:var(--nav-size)] text-cream/90 transition-colors duration-300 hover:text-pink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-pink">
            Book a class <ArrowIcon />
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-cream/20 pt-[clamp(12px,2vh,18px)]">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[length:var(--nav-size)]">
            <li><a href={`mailto:${EMAIL}`} className="hover:text-pink" translate="no">{EMAIL}</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener" className="hover:text-pink">WhatsApp</a></li>
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="hover:text-pink">Instagram</a></li>
            <li><a href={TIKTOK_URL} target="_blank" rel="noopener" className="hover:text-pink">TikTok</a></li>
          </ul>
          <p className="t-small text-cream/70">© {year} Tone Pilates Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
