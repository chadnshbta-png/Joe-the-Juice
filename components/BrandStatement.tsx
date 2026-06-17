"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const MARQUEE = ["Fresh", "Fast", "Iconic", "Hand-made", "Daily"];

export default function BrandStatement() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // ---- scroll-reactive marquee ----
      gsap.utils.toArray<HTMLElement>(".marquee__track").forEach((track) => {
        gsap.to(track, {
          xPercent: -38,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      });

      if (prefersReducedMotion()) return;

      // ---- layered parallax composition (depth movement) ----
      const layer = (sel: string, y: number, rot = 0) =>
        gsap.to(sel, {
          yPercent: y,
          rotate: rot,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      layer(".story__blob", 26);
      layer(".story__card--main", -9);
      layer(".story__chip--a", -28, -4);
      layer(".story__chip--b", 32, 5);
      layer(".story__tag", -16);

      // ---- manifesto reveal, line by line, driven by scroll ----
      const heading = root.querySelector<HTMLElement>(".statement__text");
      if (heading) {
        const split = new SplitType(heading, {
          types: "lines",
          lineClass: "stmt-line",
        });
        (split.lines || []).forEach((line) => {
          const wrap = document.createElement("span");
          wrap.className = "stmt-line-mask";
          line.parentNode?.insertBefore(wrap, line);
          wrap.appendChild(line);
        });
        gsap.set(".stmt-line", { yPercent: 115 });
        gsap.to(".stmt-line", {
          yPercent: 0,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: {
            trigger: heading,
            start: "top 82%",
            end: "bottom 60%",
            scrub: 1,
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="statement section" ref={rootRef} id="story">
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...MARQUEE, ...MARQUEE, ...MARQUEE].map((w, i) => (
            <span key={`a${i}`}>
              {w}
              <i className="marquee__dot" />
            </span>
          ))}
        </div>
      </div>

      <div className="container statement__body">
        <div className="statement__text-col">
          <p className="eyebrow" data-reveal="up">
            The Joe Philosophy
          </p>
          <h2 className="statement__text">
            We believe a juice bar can be a culture. So we built one around fresh
            ingredients, real craft and a beat you can feel — a daily ritual
            worth showing up for.
          </h2>

          <ul className="story__credo">
            <li data-reveal="up">
              <strong>2002</strong>
              <span>Born in Copenhagen</span>
            </li>
            <li data-reveal="up">
              <strong>Hand-made</strong>
              <span>Every single order</span>
            </li>
            <li data-reveal="up">
              <strong>Daily</strong>
              <span>Fresh, never frozen</span>
            </li>
          </ul>
        </div>

        <div className="statement__media" aria-hidden="true" data-reveal="up">
          <span className="story__blob" />
          <figure className="story__card story__card--main">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/general/rectangle_1720.png" alt="" loading="lazy" />
            <figcaption>Flagship — Copenhagen</figcaption>
          </figure>
          <figure className="story__chip story__chip--a">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/products/prince_of_green.jpg" alt="" loading="lazy" />
          </figure>
          <figure className="story__chip story__chip--b">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/products/cup_of_joe.jpg" alt="" loading="lazy" />
          </figure>
          <span className="story__tag">A place to belong</span>
        </div>
      </div>

      <style jsx>{`
        .statement {
          background: var(--cream);
          overflow: hidden;
          padding-block: clamp(4rem, 9vw, 9rem);
        }
        .marquee {
          width: 100%;
          overflow: hidden;
          user-select: none;
        }
        .marquee__track {
          display: flex;
          align-items: center;
          width: max-content;
          will-change: transform;
        }
        .marquee__track span {
          display: inline-flex;
          align-items: center;
          gap: clamp(1.4rem, 3vw, 3rem);
          padding-inline: clamp(0.7rem, 1.5vw, 1.5rem);
          font-family: var(--font-head);
          font-weight: 800;
          text-transform: uppercase;
          font-size: clamp(1.7rem, 5vw, 5rem);
          line-height: 1;
          color: var(--ink);
          letter-spacing: -0.015em;
        }
        .marquee__track span:nth-child(even) {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(10, 10, 10, 0.45);
        }
        .marquee__dot {
          width: clamp(0.5rem, 1.2vw, 1rem);
          height: clamp(0.5rem, 1.2vw, 1rem);
          border-radius: 50%;
          background: var(--pink-deep);
          flex: none;
        }

        .statement__body {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 6vw, 6rem);
          align-items: center;
          padding-block: clamp(3.5rem, 8vw, 8rem);
        }
        .statement__text {
          font-size: clamp(1.3rem, 2.7vw, 2.5rem);
          line-height: 1.2;
          max-width: 20ch;
          letter-spacing: -0.01em;
          font-weight: 600;
          margin-top: 1.4rem;
        }
        .statement__text :global(.stmt-line-mask) {
          display: block;
          overflow: hidden;
        }
        .statement__text :global(.stmt-line) {
          display: block;
          will-change: transform;
        }
        .story__credo {
          display: flex;
          flex-wrap: wrap;
          gap: 2rem 2.5rem;
          margin-top: clamp(2rem, 4vw, 3.5rem);
        }
        .story__credo li {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .story__credo strong {
          font-family: var(--font-head);
          font-weight: 700;
          text-transform: uppercase;
          font-size: 1.25rem;
          letter-spacing: -0.01em;
        }
        .story__credo span {
          font-size: 0.85rem;
          color: var(--gray);
          letter-spacing: 0.02em;
        }

        /* ---- floating image composition ---- */
        .statement__media {
          position: relative;
          aspect-ratio: 4 / 5;
          width: 100%;
          max-width: 34rem;
          justify-self: center;
        }
        .story__blob {
          position: absolute;
          inset: -12% -8% -8% 6%;
          border-radius: 50%;
          background: radial-gradient(
            circle at 40% 35%,
            var(--pink-soft),
            var(--pink-deep) 78%
          );
          opacity: 0.5;
          filter: blur(8px);
          will-change: transform;
        }
        .story__card--main {
          position: absolute;
          top: 6%;
          left: 8%;
          width: 74%;
          aspect-ratio: 4 / 5;
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 50px 80px -40px rgba(10, 10, 10, 0.5);
          will-change: transform;
        }
        .story__card--main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .story__card--main figcaption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 1.4rem 1.2rem 1rem;
          font-size: 0.78rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(
            to top,
            rgba(10, 10, 10, 0.6),
            transparent
          );
        }
        .story__chip {
          position: absolute;
          border-radius: 16px;
          overflow: hidden;
          background: var(--white);
          box-shadow: 0 30px 50px -28px rgba(10, 10, 10, 0.45);
          will-change: transform;
        }
        .story__chip img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .story__chip--a {
          width: 36%;
          aspect-ratio: 1;
          top: -4%;
          right: 0;
        }
        .story__chip--b {
          width: 30%;
          aspect-ratio: 1;
          bottom: 4%;
          left: -2%;
        }
        .story__tag {
          position: absolute;
          bottom: 14%;
          right: -2%;
          background: var(--ink);
          color: var(--white);
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          padding: 0.7rem 1.1rem;
          border-radius: 999px;
          white-space: nowrap;
          will-change: transform;
        }

        @media (max-width: 860px) {
          /* Collapse the doubled-up section + body padding so the marquee and
             content sit in a tighter, intentional rhythm on phones. */
          .statement {
            padding-block: clamp(2.5rem, 7vw, 4rem);
          }
          .statement__body {
            grid-template-columns: 1fr;
            gap: clamp(3rem, 10vw, 5rem);
            padding-block: clamp(2rem, 6vw, 3rem);
          }
          .statement__media {
            order: -1;
            max-width: 26rem;
            margin-inline: auto;
          }
          .statement__text {
            max-width: 26ch;
          }
        }
        @media (max-width: 480px) {
          .statement__media {
            max-width: 21rem;
          }
          /* Pull the floating tag fully inside the frame so it never clips
             against the screen edge on small phones. */
          .story__tag {
            right: 3%;
            bottom: 10%;
            font-size: 0.74rem;
            padding: 0.6rem 0.95rem;
          }
          .story__chip--a {
            width: 38%;
          }
          .story__credo {
            gap: 1.4rem 2rem;
          }
          .story__credo li {
            flex: 1 1 40%;
          }
        }
      `}</style>
    </section>
  );
}
