"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BOOK_URL, NAV } from "@/lib/content";
import { scrollToTarget } from "@/lib/scroll";

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export { ArrowIcon };

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const toggle = useRef<HTMLButtonElement>(null);

  // Highlight the section that fills most of the screen.
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 80 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  // While the menu is open the page behind it is locked and out of the tab order.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.querySelectorAll("main, footer").forEach((el) => el.toggleAttribute("inert", open));
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the menu first, then scroll, so the menu never covers the landing section.
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.overflow = "";
    document.querySelectorAll("main, footer").forEach((n) => n.removeAttribute("inert"));
    requestAnimationFrame(() => {
      scrollToTarget(el);
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    });
  };

  return (
    <header className="sticky top-0 z-50 h-[var(--header-h)] bg-cream">
      <div className="flex h-full items-center justify-between gap-6 px-[var(--gutter)]">
        <a href="#top" onClick={(e) => go(e, "top")} aria-label="Tone Pilates Studio, back to top" className="shrink-0 text-brown transition-opacity duration-300 hover:opacity-75">
          <span className="logo-mask h-[40px] md:h-[46px]" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(16px,2.2vw,36px)]">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => go(e, n.id)}
                  aria-current={active === n.id ? "location" : undefined}
                  className={`relative py-2 text-[length:var(--nav-size)] transition-colors duration-300 hover:text-olive ${
                    active === n.id ? "text-olive" : "text-ink"
                  }`}
                >
                  {n.label}
                  <span
                    aria-hidden="true"
                    className={`spiral-mask absolute -bottom-1 left-1/2 w-[7px] -translate-x-1/2 text-olive transition-opacity duration-300 ${
                      active === n.id ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-olive hidden sm:inline-flex">
            Book a class <ArrowIcon />
          </a>
          <button
            ref={toggle}
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-full bg-olive text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-px w-5 bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            key="menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="tex-swirl on-dark fixed inset-x-0 bottom-0 top-[var(--header-h)] flex flex-col justify-between overflow-y-auto overscroll-contain p-6 text-cream lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                  <a href={`#${n.id}`} onClick={(e) => go(e, n.id)} className="block py-3 text-[34px] leading-tight transition-colors duration-300 hover:text-pink">
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={BOOK_URL} target="_blank" rel="noopener" className="btn btn-pink w-full">
              Book a class <ArrowIcon />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
