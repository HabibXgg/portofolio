import { useEffect, useRef } from "react";

const motionSelector = '[data-motion="hero"], [data-motion="reveal"]';

/** Add optional entrances without making visibility depend on JavaScript. */
export default function usePortfolioMotion(contentKey) {
  const scanRef = useRef(null);

  useEffect(() => {
    if (
      typeof window.matchMedia !== "function" ||
      typeof window.IntersectionObserver !== "function" ||
      typeof Element.prototype.animate !== "function"
    ) {
      return;
    }

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const seen = new WeakSet();
    const pending = new Set();
    const animations = new Map();
    let disposed = false;

    function stop(element) {
      const animation = animations.get(element);
      if (!animation) return;
      animations.delete(element);
      animation.onfinish = null;
      animation.cancel();
    }

    function enter(element) {
      seen.add(element);
      if (
        disposed ||
        preference.matches ||
        !element.isConnected ||
        element.contains(document.activeElement)
      ) {
        return;
      }

      const hero = element.dataset.motion === "hero";
      const order = Math.min(
        4,
        Math.max(0, Number(element.dataset.motionOrder) || 0),
      );
      const interactive = element.querySelector(
        "a, button, input, textarea, summary",
      );
      const animation = element.animate(
        [
          {
            opacity: interactive ? 0.8 : 0.55,
            transform: `translateY(${hero ? 16 : 12}px)`,
          },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 520,
          delay: hero ? order * 55 : Math.min(order * 40, 120),
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        },
      );
      animations.set(element, animation);
      // Remove the effect after settling so ordinary CSS remains in charge.
      animation.onfinish = () => stop(element);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (disposed) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          pending.delete(entry.target);
          if (!seen.has(entry.target)) enter(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );

    function scan() {
      // Filtering can remove nodes before their entrance has finished.
      for (const element of animations.keys()) {
        if (!element.isConnected) stop(element);
      }
      for (const element of pending) {
        if (!element.isConnected) {
          observer.unobserve(element);
          pending.delete(element);
        }
      }
      for (const element of document.querySelectorAll(motionSelector)) {
        if (seen.has(element) || pending.has(element)) continue;
        if (preference.matches) {
          seen.add(element);
        } else {
          pending.add(element);
          observer.observe(element);
        }
      }
    }

    function respectPreference() {
      if (preference.matches) {
        for (const element of animations.keys()) stop(element);
        for (const element of pending) seen.add(element);
        observer.disconnect();
        pending.clear();
      }
      scan();
    }

    function settleInteraction(event) {
      if (!(event.target instanceof Node)) return;
      for (const element of animations.keys()) {
        if (element.contains(event.target)) stop(element);
      }
      for (const element of pending) {
        if (!element.contains(event.target)) continue;
        seen.add(element);
        observer.unobserve(element);
        pending.delete(element);
      }
    }

    scanRef.current = scan;
    preference.addEventListener("change", respectPreference);
    document.addEventListener("focusin", settleInteraction);
    document.addEventListener("pointerdown", settleInteraction, {
      passive: true,
    });

    return () => {
      disposed = true;
      scanRef.current = null;
      observer.disconnect();
      pending.clear();
      for (const element of animations.keys()) stop(element);
      preference.removeEventListener("change", respectPreference);
      document.removeEventListener("focusin", settleInteraction);
      document.removeEventListener("pointerdown", settleInteraction);
    };
  }, []);

  useEffect(() => {
    // Defer setup so React StrictMode's probe cannot consume an entrance.
    const frame = window.requestAnimationFrame(() => scanRef.current?.());
    return () => window.cancelAnimationFrame(frame);
  }, [contentKey]);
}
