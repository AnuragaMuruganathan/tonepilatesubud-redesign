"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "./Picture";

const CARDS = [
  { name: "three-heads", alt: "Three Tone members smiling together", position: "50% 30%" },
  { name: "ring-portrait", alt: "Member holding a Pilates ring", position: "50% 25%" },
  { name: "ball-smile", alt: "Member smiling during a ball exercise", position: "50% 35%" },
] as const;

/**
 * A small deck of studio photos: the front card in full, the next two peeking above it.
 * Every few seconds the front card slips to the back. No numbers and no controls; it rests while
 * hovered or focused, while off screen, in a hidden tab, and for reduced-motion visitors.
 */
export function HeroDeck() {
  const [front, setFront] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = true;
    let held = false;
    const io = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    io.observe(el);
    const hold = () => (held = true);
    const release = () => (held = false);
    el.addEventListener("pointerenter", hold);
    el.addEventListener("pointerleave", release);
    el.addEventListener("focusin", hold);
    el.addEventListener("focusout", release);
    const timer = window.setInterval(() => {
      if (onScreen && !held && !still.matches && !document.hidden) setFront((f) => (f + 1) % CARDS.length);
    }, 4200);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", hold);
      el.removeEventListener("pointerleave", release);
      el.removeEventListener("focusin", hold);
      el.removeEventListener("focusout", release);
    };
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full">
      {CARDS.map((c, i) => {
        const pos = (i - front + CARDS.length) % CARDS.length;
        return (
          <div key={c.name} data-pos={pos} aria-hidden={pos !== 0} className="deck-card tile zoom absolute inset-x-0 bottom-0 bg-earth">
            <Picture
              name={c.name}
              alt={c.alt}
              sizes="(min-width:1024px) 40vw, 100vw"
              className="cover"
              position={c.position}
              eager={i < 2}
            />
          </div>
        );
      })}
    </div>
  );
}
