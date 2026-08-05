// @ts-check
import { useEffect, useRef, useState } from "react";

/**
 * True if the user's OS/browser is set to reduce motion. Read
 * synchronously (not just inside an effect) so the reduced-motion case
 * never renders a "hidden" first frame at all — see useReveal() below.
 * @returns {boolean}
 */
function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Attach `ref` to an element to fade/slide it in the first time it
 * scrolls into view. Two deliberate short-circuits, both "fail open"
 * (show the content) rather than "fail closed" (content stuck invisible
 * forever) if anything is unsupported:
 *
 * 1. prefers-reduced-motion: reduce — isRevealed starts `true` via the
 *    lazy useState initializer below, so this never even renders a
 *    hidden first frame, let alone animates one in.
 * 2. No IntersectionObserver in this environment — reveal immediately
 *    instead of leaving the element invisible.
 *
 * @param {{ threshold?: number, rootMargin?: string }} [options]
 * @returns {{ ref: import("react").RefObject<HTMLElement>, isRevealed: boolean }}
 */
export function useReveal(options = {}) {
  const { threshold = 0.15, rootMargin = "0px 0px -10% 0px" } = options;
  const ref = useRef(null);
  // Lazy initializer — runs once, synchronously, before the first paint.
  // Passing the function itself (not calling it) is what makes this run
  // during render instead of after, which is what avoids the flash.
  const [isRevealed, setIsRevealed] = useState(prefersReducedMotion);

  useEffect(() => {
    if (isRevealed) return; // already true (reduced motion, or a fast re-run) — nothing to observe

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isRevealed, threshold, rootMargin]);

  return { ref, isRevealed };
}
