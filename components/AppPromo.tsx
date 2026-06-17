"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const FEATURES = [
  { k: "01", t: "Earn points", d: "Every order moves you forward." },
  { k: "02", t: "Level up tiers", d: "Unlock perks as you climb." },
  { k: "03", t: "Fun challenges", d: "Play, complete, get rewarded." },
];

export default function AppPromo() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Phones get a gentler parallax: the stage is smaller, so halved travel
      // keeps the floating cards beside the phone instead of sliding off it.
      const isMobile = window.matchMedia("(max-width: 900px)").matches;
      const k = isMobile ? 0.5 : 1;

      const scrub = (start = "top bottom", end = "bottom top") => ({
        trigger: root,
        start,
        end,
        scrub: 1,
      });

      // Phone tilts/floats with scroll
      gsap.fromTo(
        ".phone",
        { yPercent: 9 * k, rotate: isMobile ? 1.5 : 3 },
        {
          yPercent: -9 * k,
          rotate: isMobile ? -1 : -2,
          ease: "none",
          scrollTrigger: scrub(),
        }
      );
      // App feed gently scrolls inside the screen
      gsap.fromTo(
        ".phone__feed",
        { yPercent: 0 },
        { yPercent: -8, ease: "none", scrollTrigger: scrub() }
      );
      // Halo depth
      gsap.to(".app__halo", { yPercent: 16 * k, ease: "none", scrollTrigger: scrub() });

      // Floating UI cards — layered parallax
      gsap.to(".ucard--a", { yPercent: -46 * k, ease: "none", scrollTrigger: scrub() });
      gsap.to(".ucard--b", { yPercent: 34 * k, ease: "none", scrollTrigger: scrub() });
      gsap.to(".ucard--c", { yPercent: -24 * k, ease: "none", scrollTrigger: scrub() });

      // gentle idle float so cards feel alive
      gsap.utils.toArray<HTMLElement>(".ucard").forEach((c, i) => {
        gsap.to(c, {
          y: i % 2 ? 10 : -10,
          duration: 3 + i * 0.4,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });

      // Progressive reveal of the benefits
      gsap.from(".app__features li", {
        opacity: 0,
        y: 28,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: ".app__features",
          start: "top 88%",
          end: "top 45%",
          scrub: 1,
        },
      });
      // animated progress bar fill
      gsap.fromTo(
        ".pf__bar i",
        { scaleX: 0.15 },
        {
          scaleX: 0.8,
          ease: "none",
          scrollTrigger: { trigger: ".phone", start: "top 80%", end: "center center", scrub: 1 },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="app section" ref={rootRef} id="app">
      <div className="container app__grid">
        <div className="app__copy">
          <p className="eyebrow" data-reveal="up">
            Joe Loyalty App
          </p>
          <h2 className="display app__title" data-reveal="up">
            Order ahead.
            <br />
            Skip the line.
            <br />
            Get free <span>sh*t.</span>
          </h2>
          <p className="app__text" data-reveal="up">
            The Joe App isn&apos;t just an ordering app. Earn points with every
            order, level up through tiers and complete fun, rewarding challenges
            along the way.
          </p>

          <ul className="app__features">
            {FEATURES.map((f) => (
              <li key={f.k}>
                <span className="app__fk">{f.k}</span>
                <span className="app__ft">{f.t}</span>
                <span className="app__fd">{f.d}</span>
              </li>
            ))}
          </ul>

          <div className="app__cta" data-reveal="up">
            <a className="btn btn--lg" href="#">
              <span>Get the app</span>
            </a>
            <span className="app__store">App Store · Google Play</span>
          </div>
        </div>

        <div className="app__stage" aria-hidden="true">
          <span className="app__halo" />

          <div className="phone">
            <span className="phone__notch" />
            <div className="phone__screen">
              <div className="phone__feed">
                <div className="pf__top">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo/Logo.svg" alt="" width={26} height={26} />
                  <div className="pf__pts">
                    <small>Good morning, Alex</small>
                    <strong>1,250 pts</strong>
                  </div>
                </div>

                <div className="pf__hero">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/products/power_shake.jpg" alt="" loading="lazy" />
                  <div className="pf__heroinfo">
                    <span>Your usual</span>
                    <strong>Power Shake</strong>
                  </div>
                </div>

                <div className="pf__progress">
                  <div className="pf__bar">
                    <i />
                  </div>
                  <span>Gold tier · 80% to next reward</span>
                </div>

                <div className="pf__chips">
                  <span>Juices</span>
                  <span>Coffee</span>
                  <span>Shakes</span>
                </div>

                <button className="pf__order">Order ahead — skip the line</button>
              </div>
            </div>
          </div>

          <div className="ucard ucard--a">
            <strong>+50</strong>
            <span>points earned</span>
          </div>
          <div className="ucard ucard--b">
            <span className="ucard__ic">☕</span>
            <div>
              <strong>Free coffee</strong>
              <span>reward unlocked</span>
            </div>
          </div>
          <div className="ucard ucard--c">
            <span className="ucard__dot" />
            <div>
              <strong>Order ready</strong>
              <span>in 3 min</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .app {
          background: var(--pink);
          color: var(--ink);
          position: relative;
          overflow: hidden;
        }
        .app__grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 5vw, 5rem);
          align-items: center;
        }
        .app__title {
          font-size: clamp(1.55rem, 3.6vw, 3.3rem);
          margin-top: 1.1rem;
          letter-spacing: -0.015em;
          line-height: 1.02;
        }
        .app__title span {
          color: var(--white);
        }
        .app__text {
          margin-top: 1.6rem;
          max-width: 42ch;
          font-size: clamp(1rem, 1.3vw, 1.2rem);
          line-height: 1.55;
          color: var(--ink-soft);
        }
        .app__features {
          margin-top: 2.4rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
        }
        .app__features li {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          padding-top: 1rem;
          border-top: 1.5px solid rgba(10, 10, 10, 0.2);
        }
        .app__fk {
          font-family: var(--font-head);
          font-weight: 800;
          color: var(--white);
          font-size: 1.1rem;
        }
        .app__ft {
          font-weight: 700;
          font-size: 1.02rem;
        }
        .app__fd {
          font-size: 0.86rem;
          color: var(--ink-soft);
          line-height: 1.4;
        }
        .app__cta {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          margin-top: 2.6rem;
          flex-wrap: wrap;
        }
        .app__store {
          font-size: 0.8rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--ink-soft);
        }

        /* ---- phone stage ---- */
        .app__stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: clamp(28rem, 46vw, 40rem);
        }
        .app__halo {
          position: absolute;
          width: 78%;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(
            circle at 45% 40%,
            var(--pink-soft),
            var(--pink-deep) 72%
          );
          opacity: 0.7;
          filter: blur(12px);
          will-change: transform;
        }
        .phone {
          position: relative;
          z-index: 2;
          width: clamp(15rem, 24vw, 19rem);
          aspect-ratio: 9 / 19;
          background: #0b0b0c;
          border-radius: 2.6rem;
          padding: 0.55rem;
          box-shadow: 0 60px 90px -40px rgba(10, 10, 10, 0.55),
            inset 0 0 0 1px rgba(255, 255, 255, 0.08);
          will-change: transform;
        }
        .phone__notch {
          position: absolute;
          top: 0.85rem;
          left: 50%;
          transform: translateX(-50%);
          width: 32%;
          height: 0.45rem;
          background: #000;
          border-radius: 999px;
          z-index: 3;
        }
        .phone__screen {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 2.1rem;
          overflow: hidden;
          background: var(--cream);
        }
        .phone__feed {
          position: absolute;
          inset: 0;
          padding: 1.5rem 0.9rem 0.9rem;
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
          will-change: transform;
        }
        .pf__top {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .pf__pts {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .pf__pts small {
          font-size: 0.6rem;
          color: var(--gray);
        }
        .pf__pts strong {
          font-family: var(--font-head);
          font-weight: 800;
          font-size: 0.95rem;
        }
        .pf__hero {
          position: relative;
          border-radius: 1.1rem;
          overflow: hidden;
          aspect-ratio: 4 / 3;
          margin-top: 0.2rem;
        }
        .pf__hero img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .pf__heroinfo {
          position: absolute;
          left: 0.7rem;
          bottom: 0.6rem;
          color: #fff;
          line-height: 1.1;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
        }
        .pf__heroinfo span {
          font-size: 0.58rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0.85;
        }
        .pf__heroinfo strong {
          display: block;
          font-family: var(--font-head);
          font-weight: 800;
          font-size: 1.1rem;
        }
        .pf__progress {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          background: var(--white);
          border-radius: 0.9rem;
          padding: 0.7rem;
        }
        .pf__bar {
          height: 6px;
          border-radius: 999px;
          background: rgba(10, 10, 10, 0.1);
          overflow: hidden;
        }
        .pf__bar i {
          display: block;
          height: 100%;
          width: 100%;
          transform-origin: left center;
          transform: scaleX(0.8);
          background: var(--pink-deep);
          border-radius: 999px;
        }
        .pf__progress span {
          font-size: 0.62rem;
          color: var(--gray);
          font-weight: 600;
        }
        .pf__chips {
          display: flex;
          gap: 0.4rem;
        }
        .pf__chips span {
          font-size: 0.62rem;
          font-weight: 600;
          padding: 0.35rem 0.6rem;
          background: var(--white);
          border-radius: 999px;
          color: var(--ink-soft);
        }
        .pf__order {
          margin-top: auto;
          background: var(--pink-deep);
          color: var(--white);
          font-weight: 700;
          font-size: 0.74rem;
          padding: 0.8rem;
          border-radius: 999px;
          text-align: center;
        }

        /* ---- floating UI cards ---- */
        .ucard {
          position: absolute;
          z-index: 3;
          background: rgba(255, 255, 255, 0.86);
          backdrop-filter: blur(10px);
          border-radius: 1rem;
          padding: 0.7rem 0.9rem;
          box-shadow: 0 30px 50px -28px rgba(10, 10, 10, 0.45);
          display: flex;
          align-items: center;
          gap: 0.6rem;
          will-change: transform;
        }
        .ucard strong {
          font-family: var(--font-head);
          font-weight: 800;
          line-height: 1;
        }
        .ucard span {
          font-size: 0.68rem;
          color: var(--gray);
          font-weight: 600;
        }
        .ucard--a {
          top: 12%;
          left: 2%;
          flex-direction: column;
          align-items: flex-start;
        }
        .ucard--a strong {
          font-size: 1.6rem;
          color: var(--ink);
        }
        .ucard--b {
          top: 26%;
          right: 0%;
        }
        .ucard--b div {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .ucard--b strong {
          font-size: 0.9rem;
        }
        .ucard__ic {
          font-size: 1.3rem;
        }
        .ucard--c {
          bottom: 12%;
          left: 0%;
        }
        .ucard--c div {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .ucard--c strong {
          font-size: 0.9rem;
        }
        .ucard__dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #34c759;
          box-shadow: 0 0 0 4px rgba(52, 199, 89, 0.18);
          flex: none;
        }

        @media (max-width: 900px) {
          .app__grid {
            grid-template-columns: 1fr;
          }
          .app__stage {
            order: -1;
            min-height: 34rem;
          }
          .app__features {
            grid-template-columns: 1fr;
          }
          .app__features li {
            flex-direction: row;
            align-items: baseline;
            gap: 0.8rem;
          }
          .app__fd {
            margin-left: auto;
            text-align: right;
          }
        }
        @media (max-width: 520px) {
          /* Keep every floating card fully on-screen and a touch smaller so
             they frame the phone rather than crowd it. */
          .ucard {
            padding: 0.6rem 0.8rem;
          }
          .ucard--a {
            left: 0;
            top: 9%;
          }
          .ucard--a strong {
            font-size: 1.4rem;
          }
          .ucard--b {
            right: 0;
            top: 23%;
          }
          .ucard--c {
            left: 0;
            bottom: 10%;
          }
        }
      `}</style>
    </section>
  );
}
