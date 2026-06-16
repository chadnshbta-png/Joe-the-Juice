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

    els.forEach((el) => {
      const type = el.dataset.reveal || "up";
      const from: gsap.TweenVars = {
        opacity: 0,
        filter: "blur(8px)",
        willChange: "transform, opacity",
      };
      if (type === "up") from.y = 46;
      if (type === "scale") from.scale = 0.9;
      if (type === "left") from.x = -60;
      if (type === "right") from.x = 60;
      if (type === "clip") {
        from.clipPath = "inset(0 0 100% 0)";
        from.filter = "none";
      }
      gsap.set(el, from);
    });

    const batch = ScrollTrigger.batch("[data-reveal]", {
      start: "top 86%",
      onEnter: (group) =>
        gsap.to(group, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          filter: "blur(0px)",
          clipPath: "inset(0 0 0% 0)",
          duration: 1.05,
          ease: "power3.out",
          stagger: 0.1,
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
