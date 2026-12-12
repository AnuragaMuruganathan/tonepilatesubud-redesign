import type { KeyboardEvent } from "react";

/** Arrow / Home / End keys for a tablist with automatic activation. Tabs need ids `${prefix}-${i}`. */
export function tabKeys(e: KeyboardEvent, i: number, count: number, set: (n: number) => void, prefix: string) {
  const next =
    e.key === "ArrowRight" || e.key === "ArrowDown" ? (i + 1) % count
    : e.key === "ArrowLeft" || e.key === "ArrowUp" ? (i - 1 + count) % count
    : e.key === "Home" ? 0
    : e.key === "End" ? count - 1
    : -1;
  if (next < 0) return;
  e.preventDefault();
  set(next);
  document.getElementById(`${prefix}-${next}`)?.focus();
}
