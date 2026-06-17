"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useFrames } from "./FramesProvider";
import { gsap } from "@/lib/gsap";

export default function Preloader() {
  const { progress, ready } = useFrames();
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);
  const pct = Math.round(progress * 100);

  // Lock scrolling while the sequence loads.
  useEffect(() => {
    const lenis = () => (window as unknown as { lenis?: Lenis }).lenis;
    document.documentElement.classList.add("is-preloading");
    lenis()?.stop();
    return () => {
      document.documentElement.classList.remove("is-preloading");
    };
  }, []);

  useEffect(() => {
    if (!ready || !rootRef.current) return;
    const lenis = (window as unknown as { lenis?: Lenis }).lenis;

    const tl = gsap.timeline({
      delay: 0.35,
      onComplete: () => {
        setHidden(true);
        document.documentElement.classList.remove("is-preloading");
        lenis?.start();
        // tell the page to play its entrance
        window.dispatchEvent(new Event("preloader:done"));
      },
    });

    tl.to(".pl-counter, .pl-track, .pl-tagline", {
      yPercent: -120,
      opacity: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: "power3.in",
    })
      .to(
        ".pl-mark",
        { scale: 0.9, opacity: 0, duration: 0.5, ease: "power2.in" },
        "<"
      )
      .to(
        rootRef.current,
        {
          yPercent: -100,
          duration: 1.0,
          ease: "expo.inOut",
        },
        "-=0.2"
      );

    return () => {
      tl.kill();
    };
  }, [ready]);

  useEffect(() => {
    if (barRef.current) {
      gsap.to(barRef.current, {
        scaleX: progress,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  }, [progress]);

  if (hidden) return null;

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="pl-mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo/Logo.svg" alt="" width={84} height={84} />
      </div>

      <div className="pl-bottom">
        <div className="pl-tagline">
          <span>Fresh</span>
          <span>Fast</span>
          <span>Iconic</span>
        </div>
        <div className="pl-track">
          <span className="pl-bar" ref={barRef} />
        </div>
        <div className="pl-counter">
          <span>{pct}</span>
          <small>%</small>
        </div>
      </div>

      <style jsx>{`
        .preloader {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: var(--cream);
          color: var(--ink);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          /* Respect the safe area so the counter/track never sit under the
             notch or home indicator. Resolves to the plain clamp on desktop
             (insets are 0). */
          padding: max(clamp(1.4rem, 4vw, 3rem), env(safe-area-inset-top))
            max(clamp(1.4rem, 4vw, 3rem), env(safe-area-inset-right))
            max(clamp(1.4rem, 4vw, 3rem), env(safe-area-inset-bottom))
            max(clamp(1.4rem, 4vw, 3rem), env(safe-area-inset-left));
          overflow: hidden;
        }
        .pl-mark {
          display: flex;
          justify-content: center;
          align-items: center;
          flex: 1;
        }
        .pl-mark :global(img) {
          width: clamp(90px, 12vw, 160px);
          height: auto;
          animation: floaty 3.2s ease-in-out infinite;
        }
        @keyframes floaty {
          0%,
          100% {
            transform: translateY(0) rotate(-2deg);
          }
          50% {
            transform: translateY(-14px) rotate(2deg);
          }
        }
        .pl-bottom {
          display: grid;
          grid-template-columns: 1fr auto;
          grid-template-areas:
            "tag counter"
            "track track";
          align-items: end;
          gap: 1.2rem 1rem;
        }
        .pl-tagline {
          grid-area: tag;
          display: flex;
          gap: 1.4rem;
          font-family: var(--font-body);
          text-transform: uppercase;
          letter-spacing: 0.28em;
          font-size: clamp(0.6rem, 1vw, 0.75rem);
          color: var(--gray);
          font-weight: 600;
        }
        .pl-counter {
          grid-area: counter;
          display: flex;
          align-items: flex-start;
          font-family: var(--font-head);
          font-weight: 800;
          line-height: 0.8;
        }
        .pl-counter span {
          font-size: clamp(2.6rem, 10vw, 6rem);
          letter-spacing: -0.03em;
        }
        .pl-counter small {
          font-size: clamp(1rem, 3vw, 2rem);
          margin-top: 0.4em;
          margin-left: 0.1em;
          color: var(--pink-deep);
        }
        .pl-track {
          grid-area: track;
          height: 2px;
          width: 100%;
          background: rgba(10, 10, 10, 0.12);
          overflow: hidden;
        }
        .pl-bar {
          display: block;
          height: 100%;
          width: 100%;
          background: var(--ink);
          transform: scaleX(0);
          transform-origin: left center;
        }
      `}</style>
    </div>
  );
}
