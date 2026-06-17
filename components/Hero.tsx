"use client";

import { useEffect, useRef } from "react";
import { useFrames, TOTAL_FRAMES } from "./FramesProvider";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { HERO_STORY } from "@/lib/site-data";

/** position helper: timeline runs in "frame units" so positions == frame index */
const at = (frame: number) => frame;

export default function Hero() {
  const { images, ready } = useFrames();
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const storiesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ready || !canvasRef.current || !heroRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Mobile gets a lighter canvas: a lower DPR ceiling and cheaper image
    // smoothing keep the scrubbed sequence fluid and cut fill-rate/memory
    // pressure on phones, without touching the desktop's crisp rendering.
    const isMobile = window.matchMedia("(max-width: 820px)").matches;
    const maxDpr = isMobile ? 1.5 : 2;

    const state = { frame: 0 };
    let lastIdx = -1;

    const draw = (force = false) => {
      const idx = Math.round(state.frame);
      const img = images[idx];
      if (!img || !img.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const tw = Math.round(w * dpr);
      const th = Math.round(h * dpr);
      const sized = canvas.width === tw && canvas.height === th;
      // Scrubbing frequently holds on a single frame; skip the redraw when
      // neither the frame index nor the canvas size changed. Identical output.
      if (!force && sized && idx === lastIdx) return;
      if (canvas.width !== tw) canvas.width = tw;
      if (canvas.height !== th) canvas.height = th;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // object-fit: cover
      const ir = img.width / img.height;
      const cr = w / h;
      let dw: number, dh: number, dx: number, dy: number;
      if (cr > ir) {
        dw = w;
        dh = w / ir;
        dx = 0;
        dy = (h - dh) / 2;
      } else {
        dh = h;
        dw = h * ir;
        dy = 0;
        dx = (w - dw) / 2;
      }
      ctx.imageSmoothingQuality = isMobile ? "medium" : "high";
      ctx.drawImage(img, dx, dy, dw, dh);
      lastIdx = idx;
    };

    draw(true);

    // Respect reduced motion: just show a representative frame, no scroll pin.
    if (prefersReducedMotion()) {
      state.frame = TOTAL_FRAMES - 1;
      draw(true);
      gsap.set([introRef.current, headlineRef.current], { autoAlpha: 1 });
      gsap.set(storiesRef.current?.children ?? [], { autoAlpha: 1 });
      return;
    }

    const ctxScope = gsap.context(() => {
      const pinFactor = isMobile ? 5.5 : 7;
      // Mobile-adapted motion: shorter travel and lighter blur keep the
      // floating copy on-screen and the GPU calm on phones. Desktop keeps
      // its full cinematic distances.
      const m = {
        hlBlurIn: isMobile ? 9 : 16,
        hlBlurOut: isMobile ? 8 : 14,
        stBlurIn: isMobile ? 10 : 18,
        stBlurOut: isMobile ? 8 : 12,
        stX: isMobile ? 34 : 70,
        stXOut: isMobile ? 16 : 30,
        idle: isMobile ? 10 : 18,
        idleHl: isMobile ? 9 : 16,
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * pinFactor}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // Hero is first on the page but its trigger is created last (after the
          // frame sequence preloads). A high refresh priority guarantees its
          // pin spacer is laid down before later sections measure their offsets.
          refreshPriority: 10,
          onUpdate: (self) => {
            if (progressRef.current) {
              gsap.set(progressRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      // ---- The image sequence (every frame, none skipped) ----
      tl.to(
        state,
        {
          frame: TOTAL_FRAMES - 1,
          ease: "none",
          duration: TOTAL_FRAMES - 1,
          onUpdate: draw,
        },
        0
      );

      // ---- Intro overlay drifts away as the cup takes over ----
      tl.to(
        introRef.current,
        {
          autoAlpha: 0,
          yPercent: -14,
          filter: "blur(10px)",
          ease: "power1.in",
          duration: 60,
        },
        at(18)
      );

      // ---- Floating headline (frames 296–308) ----
      const headlineLines = headlineRef.current!.querySelectorAll(".hl-line");
      tl.set(headlineRef.current, { autoAlpha: 1 }, at(280));
      tl.fromTo(
        headlineLines,
        { yPercent: 130, opacity: 0, filter: `blur(${m.hlBlurIn}px)`, scale: 1.08 },
        {
          yPercent: 0,
          opacity: 1,
          filter: "blur(0px)",
          scale: 1,
          ease: "power3.out",
          duration: 22,
          stagger: 6,
        },
        at(282)
      );
      tl.to(
        headlineLines,
        {
          yPercent: -130,
          opacity: 0,
          filter: `blur(${m.hlBlurOut}px)`,
          ease: "power2.in",
          duration: 16,
          stagger: 4,
        },
        at(310)
      );

      // ---- Storytelling blocks (frames 324–480), alternating sides ----
      const blocks = gsap.utils.toArray<HTMLElement>(".hero-story");
      const windows = [
        { in: 326, out: 360 },
        { in: 366, out: 400 },
        { in: 406, out: 440 },
        { in: 446, out: null }, // last block lingers to the end
      ];

      blocks.forEach((block, i) => {
        const win = windows[i];
        const dir = block.classList.contains("hero-story--right") ? 1 : -1;
        const inner = block.querySelector(".hero-story__inner");

        tl.fromTo(
          block,
          {
            autoAlpha: 0,
            yPercent: 55,
            x: m.stX * dir,
            scale: 0.92,
            filter: `blur(${m.stBlurIn}px)`,
          },
          {
            autoAlpha: 1,
            yPercent: 0,
            x: 0,
            scale: 1,
            filter: "blur(0px)",
            ease: "power3.out",
            duration: 22,
          },
          at(win.in)
        );

        if (win.out !== null) {
          tl.to(
            block,
            {
              autoAlpha: 0,
              yPercent: -46,
              x: -m.stXOut * dir,
              scale: 1.05,
              filter: `blur(${m.stBlurOut}px)`,
              ease: "power2.in",
              duration: 16,
            },
            at(win.out)
          );
        }

        // continuous idle float so the text feels alive in space
        if (inner) {
          gsap.to(inner, {
            y: dir > 0 ? -m.idle : m.idle,
            duration: 3.4 + i * 0.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        }
      });

      // gentle idle float on the headline group too
      gsap.to(headlineRef.current, {
        y: -m.idleHl,
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      ScrollTrigger.refresh();
    }, heroRef);

    const onResize = () => {
      draw(true);
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctxScope.revert();
    };
  }, [ready, images]);

  return (
    <section className="hero" ref={heroRef} aria-label="Joe & The Juice">
      <canvas className="hero__canvas" ref={canvasRef} />
      <div className="hero__grain" />

      {/* Intro — editorial masthead composition framing the product */}
      <div className="hero__intro" ref={introRef}>
        <div className="hero__scrim" />
        <div className="hero__inner">
          <div className="hero__masthead">
            <span className="eyebrow">Welcome to Joe &amp; The Juice</span>
            <span className="hero__loc">Copenhagen · Since 2002</span>
          </div>

          <div className="hero__mid">
            <div className="hero__leadcol">
              <h1 className="hero__title">
                Fuel your flow<em>.</em>
              </h1>
              <p className="hero__lead">
                Cold-pressed juice, proper coffee and sandwiches — toasted to
                order, served fast.
              </p>
              <div className="hero__cta">
                <a className="btn btn--pink btn--lg" href="#menu">
                  <span>Order now</span>
                </a>
                <a className="btn btn--ghost btn--lg" href="#menu">
                  <span>See the menu</span>
                </a>
              </div>
            </div>

            <ul className="hero__sidemeta" aria-hidden="true">
              <li>
                <i>01</i> Fresh
              </li>
              <li>
                <i>02</i> Fast
              </li>
              <li>
                <i>03</i> Iconic
              </li>
            </ul>
          </div>

          <div className="hero__foot">
            <span className="hero__cue">
              <i />
              Scroll to pour
            </span>
            <span className="hero__pager">A Cup of Joe — 01 / 06</span>
          </div>
        </div>
      </div>

      {/* Floating headline */}
      <div className="hero__headline" ref={headlineRef} aria-hidden="true">
        {HERO_STORY.headline.map((line) => (
          <span className="hl-line display" key={line}>
            {line}
          </span>
        ))}
      </div>

      {/* Storytelling blocks */}
      <div className="hero__stories" ref={storiesRef}>
        {HERO_STORY.blocks.map((b, i) => (
          <article
            className={`hero-story hero-story--${b.side}`}
            key={b.kicker}
            data-index={i}
          >
            <div className="hero-story__inner">
              <span className="hero-story__kicker">{b.kicker}</span>
              <h3 className="hero-story__title display">
                {b.title.split("\n").map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </h3>
              <p className="hero-story__text">{b.text}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Scrub progress line */}
      <div className="hero__progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <style jsx>{`
        .hero {
          position: relative;
          height: 100svh;
          width: 100%;
          overflow: hidden;
          background: var(--cream);
        }
        .hero__canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
        }
        .hero__grain {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          /* soft editorial vignette drawing the eye to the centred product */
          background: radial-gradient(
            105% 80% at 50% 46%,
            transparent 42%,
            rgba(231, 221, 207, 0.5) 100%
          );
        }

        /* Intro — editorial frame */
        .hero__intro {
          position: absolute;
          inset: 0;
          z-index: 3;
          display: flex;
          justify-content: center;
        }
        .hero__scrim {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            98deg,
            rgba(239, 231, 221, 0.9) 0%,
            rgba(239, 231, 221, 0.5) 24%,
            rgba(239, 231, 221, 0) 50%
          );
        }
        .hero__inner {
          position: relative;
          width: 100%;
          max-width: 1640px;
          display: flex;
          flex-direction: column;
          padding: clamp(5rem, 9vh, 7.5rem) var(--gut)
            clamp(1.6rem, 4vh, 2.6rem);
        }
        .hero__masthead {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding-bottom: 1.1rem;
          border-bottom: 1px solid rgba(10, 10, 10, 0.16);
        }
        .hero__loc {
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--gray);
          font-weight: 600;
        }
        .hero__mid {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          min-height: 0;
        }
        .hero__leadcol {
          max-width: min(22rem, 32vw);
        }
        .hero__title {
          font-family: var(--font-head);
          font-weight: 600;
          font-size: clamp(2rem, 4vw, 3.4rem);
          line-height: 0.98;
          letter-spacing: -0.01em;
          color: var(--ink);
        }
        .hero__title em {
          color: var(--pink-deep);
          font-style: normal;
        }
        .hero__lead {
          margin-top: 1.4rem;
          max-width: 30ch;
          font-size: clamp(0.95rem, 1.1vw, 1.08rem);
          line-height: 1.5;
          color: var(--ink-soft);
        }
        .hero__cta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.7rem;
          margin-top: 1.8rem;
        }
        .hero__sidemeta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.7rem;
          text-align: right;
        }
        .hero__sidemeta li {
          font-family: var(--font-head);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          font-size: 0.92rem;
          color: var(--ink-soft);
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }
        .hero__sidemeta i {
          font-style: normal;
          font-family: var(--font-body);
          font-size: 0.66rem;
          color: var(--pink-deep);
          font-weight: 700;
        }
        .hero__foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .hero__pager {
          font-size: 0.72rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--gray);
          font-weight: 600;
        }
        .hero__cue {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 0.72rem;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: var(--gray);
          font-weight: 600;
        }
        .hero__cue i {
          position: relative;
          width: 46px;
          height: 1px;
          background: rgba(10, 10, 10, 0.25);
          overflow: hidden;
        }
        .hero__cue i::after {
          content: "";
          position: absolute;
          inset: 0;
          background: var(--ink);
          transform: translateX(-100%);
          animation: cue 2.2s var(--ease-inout) infinite;
        }
        @keyframes cue {
          0% {
            transform: translateX(-100%);
          }
          60%,
          100% {
            transform: translateX(100%);
          }
        }

        /* Floating headline */
        .hero__headline {
          position: absolute;
          inset: 0;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.02em;
          visibility: hidden;
          pointer-events: none;
          mix-blend-mode: multiply;
        }
        .hero__headline :global(.hl-line) {
          font-size: clamp(2rem, 8.5vw, 8.5rem);
          color: var(--ink);
          line-height: 0.9;
          letter-spacing: -0.015em;
          will-change: transform, opacity, filter;
        }

        /* Stories */
        .hero__stories {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
        }
        .hero-story {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: min(40ch, 42vw);
          visibility: hidden;
          will-change: transform, opacity, filter;
        }
        .hero-story--left {
          left: var(--gut);
          text-align: left;
        }
        .hero-story--right {
          right: var(--gut);
          text-align: right;
        }
        .hero-story__kicker {
          display: inline-block;
          font-size: 0.72rem;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: var(--pink-deep);
          font-weight: 700;
          margin-bottom: 0.9rem;
        }
        .hero-story__title {
          font-size: clamp(1.35rem, 2.8vw, 2.5rem);
          color: var(--ink);
          display: flex;
          flex-direction: column;
          line-height: 1.02;
          letter-spacing: -0.01em;
        }
        .hero-story--right .hero-story__title {
          align-items: flex-end;
        }
        .hero-story__text {
          margin-top: 1.2rem;
          font-size: clamp(0.95rem, 1.3vw, 1.15rem);
          line-height: 1.5;
          color: var(--ink-soft);
          max-width: 36ch;
        }
        .hero-story--right .hero-story__text {
          margin-left: auto;
        }

        /* Progress */
        .hero__progress {
          position: absolute;
          left: 0;
          bottom: 0;
          z-index: 4;
          height: 3px;
          width: 100%;
          background: rgba(10, 10, 10, 0.08);
        }
        .hero__progress span {
          display: block;
          height: 100%;
          width: 100%;
          transform: scaleX(0);
          transform-origin: left center;
          background: var(--pink-deep);
        }

        @media (max-width: 860px) {
          /* Clear the fixed navbar at the top and the home indicator at the
             bottom, so the masthead and CTA always sit in the safe zone. */
          .hero__inner {
            padding: max(4.75rem, calc(env(safe-area-inset-top) + 4.25rem))
              var(--gut)
              max(1.5rem, calc(env(safe-area-inset-bottom) + 1.1rem));
          }
          .hero__scrim {
            background: linear-gradient(
              to top,
              rgba(239, 231, 221, 0.94) 8%,
              rgba(239, 231, 221, 0.45) 34%,
              rgba(239, 231, 221, 0) 60%
            );
          }
          .hero__mid {
            align-items: flex-end;
          }
          .hero__leadcol {
            max-width: 100%;
          }
          .hero__title {
            font-size: clamp(2.1rem, 9vw, 3.2rem);
          }
          .hero__lead {
            max-width: 32ch;
            font-size: 1rem;
            margin-top: 1.1rem;
          }
          .hero__cta {
            margin-top: 1.4rem;
          }
          .hero__sidemeta {
            display: none;
          }
          .hero__loc {
            display: none;
          }
          .hero__pager {
            display: none;
          }
        }

        @media (max-width: 820px) {
          /* Bigger, more confident floating headline on phones. */
          .hero__headline :global(.hl-line) {
            font-size: clamp(2.6rem, 13vw, 4.6rem);
          }
          /* Anchor the storytelling copy to the lower third so it floats
             below the centred cup instead of across it. GSAP keeps driving
             the transform; only the resting anchor changes. */
          .hero-story {
            top: auto;
            bottom: max(12%, calc(env(safe-area-inset-bottom) + 8%));
            transform: none;
            width: min(82vw, 32ch);
          }
          .hero-story--left,
          .hero-story--right {
            left: var(--gut);
            right: var(--gut);
            text-align: left;
          }
          .hero-story--right .hero-story__title {
            align-items: flex-start;
          }
          .hero-story--right .hero-story__text {
            margin-left: 0;
          }
          .hero-story__text {
            margin-top: 0.9rem;
            font-size: 1rem;
          }
          .hero-story__kicker {
            margin-bottom: 0.7rem;
          }
        }

        @media (max-width: 520px) {
          /* Two-up CTA so the buttons never wrap into a tall stack and the
             whole intro stays comfortably above the fold. */
          .hero__cta :global(.btn) {
            flex: 1 1 0;
          }
        }
      `}</style>
    </section>
  );
}
