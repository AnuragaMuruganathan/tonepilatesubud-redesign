import type { ElementType } from "react";

/** Heading whose words rise out of their own line box (animated by Motion.tsx). */
/** `accent` colours the last N words (two-tone headings); `accentClass` picks the colour. */
export function Kinetic({
  text,
  id,
  as: Tag = "h2",
  className = "",
  accent = 0,
  accentClass = "text-olive",
}: {
  text: string;
  id?: string;
  as?: ElementType;
  className?: string;
  accent?: number;
  accentClass?: string;
}) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={className} data-kinetic aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className={i >= words.length - accent ? `kw ${accentClass}` : "kw"} aria-hidden="true">
          <span>{w}</span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
