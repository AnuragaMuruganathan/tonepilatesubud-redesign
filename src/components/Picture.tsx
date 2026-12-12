import images from "@/lib/images.json";

type Entry = { w: number; h: number; srcs: { w: number; src: string }[] };
const MANIFEST = images as Record<string, Entry>;

type Props = {
  name: keyof typeof images;
  alt: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** load immediately but without high fetch priority (above the fold on desktop only) */
  eager?: boolean;
  position?: string;
};

/** Plain <img> with a WebP srcset of the pre-resized files: responsive without the image optimiser. */
export function Picture({ name, alt, sizes = "100vw", className = "", priority = false, eager = false, position }: Props) {
  const e = MANIFEST[name];
  const largest = e.srcs[e.srcs.length - 1];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={largest.src}
      srcSet={e.srcs.map((s) => `${s.src} ${s.w}w`).join(", ")}
      sizes={sizes}
      width={e.w}
      height={e.h}
      alt={alt}
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}

/** src/srcSet/width/height for a manifest image, for <img> tags that need their own classes (decorative art). */
export function imgAttrs(name: keyof typeof images) {
  const e = MANIFEST[name];
  return {
    src: e.srcs[e.srcs.length - 1].src,
    srcSet: e.srcs.map((s) => `${s.src} ${s.w}w`).join(", "),
    width: e.w,
    height: e.h,
  };
}
