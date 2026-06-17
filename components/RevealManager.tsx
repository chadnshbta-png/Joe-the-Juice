"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Global scroll-reveal engine. Any element with a `data-reveal` attribute
 * animates into view as it enters the viewport. Variants:
 *   data-reveal="up" | "scale" | "left" | "right" | "clip"
 * Group staggering happens automatically via ScrollTrigger.batch.
 */
export default function RevealManager() {
  useEffect(() => {
    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    if (!els.length) return;

    if (prefersReducedMotion()) {
      gsap.set(els, { opacity: 1, clearProps: "transform,filter" });
      return;
    }

    // Phones skip the animated blur (the costliest part to composite while
    // scrolling) and use slightly shorter travel/timing for a snappier,
    // jank-free reveal. Desktop keeps the full soft-focus entrance.
    const isMobile = window.matchMedia("(max-width: 820px)").matches;

    els.forEach((el) => {
      const type = el.dataset.reveal || "up";
      const from: gsap.TweenVars = {
        opacity: 0,
        filter: isMobile ? "none" : "blur(8px)",
        willChange: "transform, opacity",
      };
      if (type === "up") from.y = isMobile ? 32 : 46;
      if (type === "scale") from.scale = 0.9;
      if (type === "left") from.x = isMobile ? -40 : -60;
      if (type === "right") from.x = isMobile ? 40 : 60;
      if (type === "clip") {
        from.clipPath = "inset(0 0 100% 0)";
        from.filter = "none";
      }
      gsap.set(el, from);
    });

    const batch = ScrollTrigger.batch("[data-reveal]", {
      start: isMobile ? "top 90%" : "top 86%",
      onEnter: (group) =>
        gsap.to(group, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          filter: isMobile ? "none" : "blur(0px)",
          clipPath: "inset(0 0 0% 0)",
          duration: isMobile ? 0.8 : 1.05,
          ease: "power3.out",
          stagger: isMobile ? 0.08 : 0.1,
          overwrite: true,
        }),
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("preloader:done", refresh);
    const t = setTimeout(refresh, 300);

    return () => {
      window.removeEventListener("preloader:done", refresh);
      clearTimeout(t);
      batch.forEach((st) => st.kill());
    };
  }, []);

  return null;
}
