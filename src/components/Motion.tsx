"use client";

import { useEffect } from "react";
import { animate, inView, scroll } from "motion";
import Lenis from "lenis";
import { scrollToTarget } from "@/lib/scroll";

type Stop = () => void;
type Margin = NonNullable<NonNullable<Parameters<typeof inView>[2]>["margin"]>;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
const IRIS_SHUT = "circle(0% at 50% 55%)";
const IRIS_OPEN = "circle(80% at 50% 55%)";
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (t: number) => t * t * (3 - 2 * t);
const RISE = { type: "spring", visualDuration: 0.95, bounce: 0.22 } as const;
const FAN = { type: "spring", visualDuration: 1.05, bounce: 0.24 } as const;

/**
 * Site-wide motion, built on Motion (motion.dev): `inView` triggers each entrance as it scrolls
 * in, `animate` plays it with springs, `scroll` links the photo drift and the logo spiral to the
 * scroll position. Everything animates transform, clip-path or opacity, stays inside its own tile
 * or section, and plays once. Reduced-motion visitors get native scrolling and the final state.
 */
export function Motion() {
  useEffect(() => {
    // In-page links outside the header (footer, skip link) use the same scroll + focus path.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = a?.getAttribute("href")?.slice(1);
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, "", id === "top" ? location.pathname : `#${id}`);
    };
    document.addEventListener("click", onClick);

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let teardown: Stop | null = null;
    const apply = () => {
      teardown?.();
      teardown = calm.matches ? null : setup();
    };
    apply();
    calm.addEventListener("change", apply);

    return () => {
      document.removeEventListener("click", onClick);
      calm.removeEventListener("change", apply);
      teardown?.();
    };
  }, []);

  return null;
}

function setup(): Stop {
  const stops: Stop[] = [];

  // Smooth, weighted scrolling. Lenis moves the real window scroll, so Motion's
  // IntersectionObserver triggers and scroll timelines follow it without any bridge.
  const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, autoRaf: true });
  window.__lenis = lenis;
  stops.push(() => {
    lenis.destroy();
    delete window.__lenis;
  });

  const desktop = window.matchMedia("(min-width: 1024px)").matches;
  const radius = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--radius")) || 12;
  const open = `inset(0% 0% 0% 0% round ${radius}px)`;
  // Tall photos open upward; wide ones sweep in from the side they sit on.
  const shutFor = (el: Element) => {
    const r = el.getBoundingClientRect();
    if (r.width < r.height * 1.25) return `inset(100% 0% 0% 0% round ${radius}px)`;
    return r.left + r.width / 2 < window.innerWidth / 2
      ? `inset(0% 100% 0% 0% round ${radius}px)`
      : `inset(0% 0% 0% 100% round ${radius}px)`;
  };
  const below = (el: Element, share = 1) => el.getBoundingClientRect().top > window.innerHeight * share;

  /** Run `play` once, the first time `el` is far enough into the screen. */
  const once = (el: Element, play: () => void, opts: { margin?: Margin; amount?: number }) => {
    const stop = inView(
      el,
      () => {
        play();
        stop();
      },
      opts,
    );
    stops.push(stop);
  };

  // Headings ink in word by word, tied to the scroll: each word darkens from a faint ghost as the
  // heading travels up the screen, and is fully set by the time it reaches the top half. Opacity
  // only, so the words never move out of their own line.
  document.querySelectorAll<HTMLElement>("[data-kinetic]").forEach((h) => {
    const words = [...h.querySelectorAll<HTMLElement>(".kw > span")];
    const n = words.length;
    const paint = (p: number) =>
      words.forEach((w, k) => {
        const t = easeOut(clamp01(p * (n + 1) - k));
        w.style.opacity = (0.14 + 0.86 * t).toFixed(3);
      });
    stops.push(scroll(paint, { target: h, offset: ["start 96%", "start 50%"] }));
  });

  // Three kinds of entrance, sequenced tile by tile: photos unmask while the picture settles from
  // a zoom, class cards are dealt up one after another with a tilt back into place, everything
  // else springs up from slightly smaller.
  const fanFrom = { opacity: 0, y: 110, rotateX: 14, transformPerspective: 1400 };
  const riseFrom = { opacity: 0, y: 56, scale: 0.94 };
  const hide = (el: HTMLElement) => {
    if (el.matches("[data-fan]")) {
      el.style.transformOrigin = "50% 100%";
      animate(el, fanFrom, { duration: 0 });
    } else if (el.matches(".zoom")) el.style.clipPath = shutFor(el);
    else if (el.matches("[data-iris]")) el.style.clipPath = IRIS_SHUT;
    else animate(el, riseFrom, { duration: 0 });
  };
  const reveal = (targets: HTMLElement[]) => {
    let fans = 0;
    targets.forEach((el, i) => {
      const at = i * 0.1;
      if (el.matches("[data-fan]")) {
        const d = 0.15 + fans++ * 0.14;
        el.style.transformOrigin = "50% 100%";
        animate(
          el,
          { opacity: [0, 1], y: [110, 0], rotateX: [14, 0], transformPerspective: 1400 },
          { default: { ...FAN, delay: d }, opacity: { duration: 0.5, ease: "easeOut", delay: d * 0.4 } },
        );
      } else if (el.matches(".zoom")) {
        animate(el, { clipPath: [shutFor(el), open] }, { duration: 1.4, ease: EASE_IN_OUT, delay: at }).then(() =>
          el.style.removeProperty("clip-path"),
        );
        const img = el.querySelector("img.cover");
        if (img) animate(img, { "--ps": [1.28, 1.05] }, { duration: 1.9, ease: EASE_OUT, delay: at });
      } else if (el.matches("[data-iris]")) {
        // the map opens as a widening circle from its centre
        animate(el, { clipPath: [IRIS_SHUT, IRIS_OPEN] }, { duration: 1.5, ease: EASE_IN_OUT, delay: at + 0.1 }).then(() =>
          el.style.removeProperty("clip-path"),
        );
      } else {
        animate(
          el,
          { opacity: [0, 1], y: [56, 0], scale: [0.94, 1] },
          { default: { ...RISE, delay: at }, opacity: { duration: 0.55, ease: "easeOut", delay: at * 0.4 } },
        );
      }
    });
  };

  const items = (root: ParentNode) => [...root.querySelectorAll<HTMLElement>("[data-reveal], [data-fan]")];
  if (desktop) {
    // Every section is one screen: its tiles play in sequence as it starts to come in. Each tile
    // fades in almost at once (nothing sits blank on screen) while its movement keeps the sequence.
    document.querySelectorAll<HTMLElement>("main > section").forEach((sec) => {
      const list = items(sec).filter((el) => !el.matches("[data-scrub]"));
      if (!list.length) return;
      if (below(sec)) list.forEach(hide);
      once(sec, () => reveal(list), { margin: "0px 0px -10% 0px" });
    });
  } else {
    // Stacked phone layout: each tile enters on its own once it is well onto the screen.
    items(document).forEach((el) => {
      if (below(el)) hide(el);
      once(el, () => reveal([el]), { margin: "0px 0px -12% 0px" });
    });
  }

  // Photos drift two percent inside their clipped frame while the frame crosses the screen.
  document.querySelectorAll<HTMLElement>(".zoom img.cover").forEach((img) => {
    img.style.setProperty("--ps", "1.05");
    const frame = img.closest(".zoom") ?? img;
    stops.push(
      scroll((p: number) => img.style.setProperty("--py", `${(p * 4 - 2).toFixed(3)}%`), {
        target: frame,
        offset: ["start end", "end start"],
      }),
    );
  });

  // Spirals turn with the scroll: the hero logo as the hero leaves, the rule marks as their
  // section passes through the screen.
  document.querySelectorAll<HTMLElement>("[data-spin]").forEach((el) => {
    const through = el.dataset.spin === "through";
    const target = through ? el : (el.closest("section") ?? el);
    stops.push(
      scroll(animate(el, { rotate: through ? [-150, 150] : [0, 240] }, { ease: "linear" }), {
        target,
        offset: through ? ["start end", "end start"] : ["start start", "end start"],
      }),
    );
  });

  // Desktop set pieces, tied to the scroll and settled by the time the tile is fully on screen,
  // so a menu click always lands on the finished layout. None of them reaches outside its tile's
  // own box (clip-path, or scale-down + turn about the centre), so nothing spills past the section:
  //  window: the studio photo opens from a small framed window while the picture zooms out.
  //  rise:   the three pillar tiles fill up from the bottom in a staggered wave, figures turning in.
  //  fan:    the class cards start as a small fanned hand of cards and open out into a row.
  if (desktop) {
    document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
      const kind = el.dataset.scrub;
      const i = Number(el.dataset.i ?? 0);
      const img = el.querySelector<HTMLElement>("img.cover");
      const fig = kind === "rise" ? el.querySelector<HTMLElement>("img:not(.cover)") : null;
      // the figure keeps its hover lift (translate) but follows the scroll without easing lag
      if (fig) fig.style.transitionProperty = "translate";
      const paint = (e: number) => {
        const k = 1 - e;
        const done = k < 0.002;
        if (kind === "window") {
          el.style.clipPath = done
            ? ""
            : `inset(${(k * 16).toFixed(2)}% ${(k * 22).toFixed(2)}% ${(k * 16).toFixed(2)}% ${(k * 22).toFixed(2)}% round ${(radius + k * 60).toFixed(1)}px)`;
          img?.style.setProperty("--ps", (1.05 + k * 0.15).toFixed(3));
        } else if (kind === "rise") {
          el.style.clipPath = done ? "" : `inset(${(k * 100).toFixed(2)}% 0% 0% 0% round ${radius}px)`;
          if (fig) fig.style.transform = done ? "" : `scale(${(0.55 + 0.45 * e).toFixed(3)}) rotate(${(-k * 25).toFixed(2)}deg)`;
        } else if (kind === "fan") {
          const c = i - 1;
          el.style.transform = done
            ? ""
            : `translateX(${(-c * k * 60).toFixed(1)}px) scale(${(1 - k * 0.18).toFixed(3)}) rotate(${(c * k * 10).toFixed(2)}deg)`;
        }
      };
      // the pillar wave: each tile starts a little after the one before and all finish together
      const shift = kind === "rise" ? i * 0.14 : 0;
      // An even S-curve over the tile's whole way in, so the change is still visibly under way
      // mid-scroll instead of finishing in the first few frames.
      stops.push(scroll((p: number) => paint(smooth(clamp01((p / 0.95 - shift) / (1 - shift)))), { target: el, offset: ["start end", "end end"] }));
    });
  }

  return () => {
    stops.forEach((s) => s());
    // Switching to reduced motion mid-visit must never leave a tile hidden.
    document
      .querySelectorAll<HTMLElement>("[data-reveal], [data-fan], [data-kinetic] .kw > span, [data-spin], [data-scrub], [data-scrub] img:not(.cover)")
      .forEach((el) => ["opacity", "transform", "clip-path", "rotate", "transition-property"].forEach((p) => el.style.removeProperty(p)));
  };
}
