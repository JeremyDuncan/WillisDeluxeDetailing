import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Stagger in milliseconds */
  delay?: number;
  className?: string;
};

/** Content must never stay hidden longer than this, whatever the environment. */
const SAFETY_TIMEOUT_MS = 4000;

/**
 * Fades + lifts its children into view the first time they reach the viewport.
 *
 * The reveal is pure decoration and must never be able to hide content
 * permanently, so visibility is guaranteed on several independent levels.
 *
 * It deliberately uses a CSS *transition* between two real utility classes
 * rather than a keyframe animation. A keyframe animation makes the visible
 * state a property of the animation itself, so any environment that does not
 * advance animations (throttled background tab, frozen compositor, embedded
 * webview) pins the element at the transparent 0% keyframe and the content is
 * simply never seen. With a transition, `opacity-100` is the element's actual
 * computed style, so the worst case is an un-animated snap into view.
 *
 * The trigger is likewise layered:
 *   1. prefers-reduced-motion -> visible immediately, no motion at all.
 *   2. IntersectionObserver   -> the normal progressive-scroll case.
 *   3. A passive scroll/resize listener, checked synchronously, which catches
 *      sections the user *jumps past* (anchor links, End key, restored scroll
 *      position) where no intersection change is ever reported.
 *   4. A safety timeout, for environments that fire neither event.
 */
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let lastCheck = 0;
    let done = false;
    let observer: IntersectionObserver | null = null;
    let safetyTimer = 0;
    let staggerTimer = 0;

    function onScroll() {
      // Checked synchronously rather than inside requestAnimationFrame, which
      // is throttled or suspended in background tabs and battery-saver modes.
      const now = Date.now();
      if (now - lastCheck < 80) return;
      lastCheck = now;
      if (hasArrived()) reveal();
    }

    // Tear down the triggers. The stagger timer is deliberately left running:
    // it is what actually makes the content visible.
    const stopTriggers = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (safetyTimer) window.clearTimeout(safetyTimer);
    };

    // True once the element's top edge has reached the viewport, which also
    // covers elements already scrolled past (negative top).
    const hasArrived = () =>
      node.getBoundingClientRect().top < window.innerHeight * 0.92;

    const reveal = (fromSafetyTimeout = false) => {
      if (done) return;
      done = true;
      // Skip the transition when it cannot actually run:
      //  - the safety timeout fired, so no observer/scroll signal ever arrived;
      //  - or the tab is hidden, where requestAnimationFrame is suspended and a
      //    CSS transition can never advance from 0 to 1.
      // In both cases snap straight to visible rather than interpolating.
      const cannotAnimate = fromSafetyTimeout || document.hidden;
      if (cannotAnimate) setInstant(true);
      if (delay > 0 && !cannotAnimate) {
        staggerTimer = window.setTimeout(() => setShown(true), delay);
      } else {
        setShown(true);
      }
      stopTriggers();
    };

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setInstant(true);
      setShown(true);
      return;
    }

    safetyTimer = window.setTimeout(() => reveal(true), SAFETY_TIMEOUT_MS);

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) reveal();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Catch anything already in view (or above it) on first paint.
    if (hasArrived()) reveal();

    return () => {
      stopTriggers();
      if (staggerTimer) window.clearTimeout(staggerTimer);
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`${instant ? "" : "transition-[opacity,transform] duration-700 ease-out"} ${
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
