"use client";

import { useEffect, useRef } from "react";
import { STORES } from "@/lib/site-data";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function StoreLocator() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const scrub = {
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      };
      gsap.to(".stores__glow", { yPercent: 26, ease: "none", scrollTrigger: scrub });
      gsap.fromTo(
        ".stores__list",
        { yPercent: 5 },
        { yPercent: -5, ease: "none", scrollTrigger: scrub }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="stores section" id="stores" ref={rootRef}>
      <span className="stores__glow" aria-hidden="true" />
      <div className="container stores__grid">
        <div className="stores__intro">
          <p className="eyebrow" data-reveal="up">
            Find a Joe &amp; The Juice
          </p>
          <h2 className="display stores__title" data-reveal="up">
            Near
            <br />
            you.
          </h2>
          <p className="stores__text" data-reveal="up">
            We&apos;re popping up in airports, high streets and corners near you.
            Find your closest Joe and make it part of the routine.
          </p>
          <a className="btn btn--lg" href="#" data-reveal="up">
            <span>Open the store locator</span>
          </a>
        </div>

        <ul className="stores__list">
          {STORES.map((s, i) => {
            const open = s.hours.toLowerCase().includes("open");
            return (
              <li className="store" key={s.name} data-reveal="up">
                <div className="store__top">
                  <span className="store__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`store__status ${open ? "is-open" : ""}`}>
                    <i />
                    {s.hours}
                  </span>
                </div>
                <h3 className="store__name">{s.name}</h3>
                <p className="store__area">{s.area}</p>
                <p className="store__addr">{s.address}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <style jsx>{`
        .stores {
          background: var(--cream);
          position: relative;
          overflow: hidden;
        }
        .stores__glow {
          position: absolute;
          top: -10%;
          left: -8%;
          width: 38vw;
          max-width: 32rem;
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(
            circle at 40% 40%,
            var(--pink-soft),
            transparent 70%
          );
          opacity: 0.7;
          pointer-events: none;
          will-change: transform;
          z-index: 0;
        }
        .stores__grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: clamp(2rem, 5vw, 5rem);
          align-items: start;
        }
        .stores__intro {
          position: sticky;
          top: 18vh;
        }
        .stores__title {
          font-size: clamp(1.8rem, 4.4vw, 3.9rem);
          margin-top: 1.1rem;
          letter-spacing: -0.015em;
          line-height: 0.96;
        }
        .stores__text {
          margin-top: 1.4rem;
          max-width: 34ch;
          color: var(--ink-soft);
          font-size: 1.05rem;
        }
        .stores__intro .btn {
          margin-top: 2rem;
        }
        .stores__list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(0.8rem, 1.4vw, 1.2rem);
        }
        .store {
          background: var(--white);
          border-radius: 22px;
          padding: clamp(1.3rem, 2vw, 1.8rem);
          transition: transform 0.5s var(--ease-out),
            box-shadow 0.5s var(--ease-out);
          min-height: 12rem;
          display: flex;
          flex-direction: column;
        }
        .store:hover {
          transform: translateY(-6px);
          box-shadow: 0 26px 50px -28px rgba(10, 10, 10, 0.25);
        }
        .store__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.4rem;
        }
        .store__num {
          font-family: var(--font-head);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--pink-deep);
        }
        .store__status {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.74rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--gray);
        }
        .store__status i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--gray);
        }
        .store__status.is-open {
          color: #1f7a3f;
        }
        .store__status.is-open i {
          background: #34c759;
          box-shadow: 0 0 0 4px rgba(52, 199, 89, 0.18);
        }
        .store__name {
          font-family: var(--font-head);
          font-weight: 700;
          text-transform: uppercase;
          font-size: clamp(1rem, 1.4vw, 1.25rem);
          line-height: 1.08;
          margin-top: auto;
        }
        .store__area {
          margin-top: 0.4rem;
          color: var(--pink-deep);
          font-weight: 600;
          font-size: 0.9rem;
        }
        .store__addr {
          margin-top: 0.6rem;
          color: var(--ink-soft);
          font-size: 0.92rem;
          line-height: 1.45;
        }

        @media (max-width: 900px) {
          .stores__grid {
            grid-template-columns: 1fr;
          }
          .stores__intro {
            position: static;
          }
          /* Touch press state, since hover lift never fires on a phone. */
          .store:active {
            transform: translateY(-3px);
            box-shadow: 0 20px 40px -26px rgba(10, 10, 10, 0.22);
          }
        }
        @media (max-width: 560px) {
          .stores__list {
            grid-template-columns: 1fr;
          }
          .store {
            min-height: 0;
          }
        }
      `}</style>
    </section>
  );
}
