"use client";

import { useEffect, useRef } from "react";
import { MENU_CATEGORIES } from "@/lib/site-data";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function MenuShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const preview = previewRef.current;
    const img = imgRef.current;
    if (!root) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // subtle scroll-driven depth on the heading (all devices)
      if (!reduce) {
        gsap.fromTo(
          ".menu__head",
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "center center",
              scrub: 1,
            },
          }
        );
      }

      if (!fine || !preview || !img) return;

      const xTo = gsap.quickTo(preview, "x", { duration: 0.55, ease: "power3" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.55, ease: "power3" });
      gsap.set(preview, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.8 });

      const list = root.querySelector<HTMLElement>(".menu__list");
      if (!list) return;

      const onMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const onEnter = () =>
        gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power2.out" });
      const onLeave = () =>
        gsap.to(preview, { autoAlpha: 0, scale: 0.8, duration: 0.4, ease: "power2.in" });

      list.addEventListener("mousemove", onMove);
      list.addEventListener("mouseenter", onEnter);
      list.addEventListener("mouseleave", onLeave);

      const rows = gsap.utils.toArray<HTMLElement>(".menu__row");
      const rowHandlers: Array<() => void> = [];
      rows.forEach((row) => {
        const src = row.dataset.img!;
        const onRowEnter = () => {
          img.src = src;
          gsap.fromTo(
            img,
            { scale: 1.12, opacity: 0.4 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "power3.out" }
          );
        };
        row.addEventListener("mouseenter", onRowEnter);
        rowHandlers.push(() => row.removeEventListener("mouseenter", onRowEnter));
      });

      return () => {
        list.removeEventListener("mousemove", onMove);
        list.removeEventListener("mouseenter", onEnter);
        list.removeEventListener("mouseleave", onLeave);
        rowHandlers.forEach((fn) => fn());
      };
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="menu section" ref={rootRef} id="menu">
      <div className="container">
        <header className="menu__head">
          <p className="eyebrow" data-reveal="up">
            The Menu
          </p>
          <h2 className="display menu__title" data-reveal="up">
            Twelve ways
            <br />
            to Joe.
          </h2>
          <p className="menu__intro" data-reveal="up">
            Every category, made fresh and built to order. Hover to taste with
            your eyes — then make it yours.
          </p>
        </header>

        <ol className="menu__list">
          {MENU_CATEGORIES.map((c, i) => (
            <li className="menu__row" key={c.name} data-img={c.img} data-reveal="up">
              <a href="#" className="menu__link">
                <span className="menu__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="menu__name">{c.name}</span>
                <span className="menu__meta">{c.count}</span>
                <span className="menu__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="menu__preview" ref={previewRef} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={imgRef} src={MENU_CATEGORIES[0].img} alt="" />
      </div>

      <style jsx>{`
        .menu {
          background: var(--white);
          position: relative;
        }
        .menu__head {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: end;
          gap: 1.5rem;
          margin-bottom: clamp(2.5rem, 5vw, 5rem);
        }
        .menu__title {
          grid-column: 1;
          font-size: clamp(1.8rem, 4.8vw, 4.2rem);
          letter-spacing: -0.015em;
          line-height: 0.98;
        }
        .menu__head .eyebrow {
          grid-column: 1;
        }
        .menu__intro {
          grid-column: 2;
          max-width: 38ch;
          justify-self: end;
          color: var(--ink-soft);
          font-size: 1.05rem;
        }
        .menu__list {
          border-top: 1px solid rgba(10, 10, 10, 0.12);
        }
        .menu__link {
          display: grid;
          grid-template-columns: 4rem 1fr auto 3rem;
          align-items: center;
          gap: 1rem;
          padding: clamp(1.1rem, 2.4vw, 2rem) 0;
          border-bottom: 1px solid rgba(10, 10, 10, 0.12);
          position: relative;
          transition: color 0.4s ease;
        }
        .menu__link::before {
          content: "";
          position: absolute;
          left: -2vw;
          right: -2vw;
          top: 0;
          bottom: 0;
          background: var(--pink-soft);
          opacity: 0;
          transform: scaleY(0.4);
          transform-origin: center;
          transition: opacity 0.4s ease, transform 0.5s var(--ease-out);
          z-index: 0;
          border-radius: 14px;
        }
        .menu__row:hover .menu__link::before {
          opacity: 1;
          transform: scaleY(1);
        }
        .menu__num,
        .menu__name,
        .menu__meta,
        .menu__arrow {
          position: relative;
          z-index: 1;
        }
        .menu__num {
          font-family: var(--font-body);
          font-weight: 600;
          color: var(--gray);
          font-size: 0.9rem;
        }
        .menu__name {
          font-family: var(--font-head);
          font-weight: 700;
          text-transform: uppercase;
          font-size: clamp(1.05rem, 2.4vw, 1.9rem);
          line-height: 1;
          letter-spacing: 0;
          transition: transform 0.5s var(--ease-out);
        }
        .menu__row:hover .menu__name {
          transform: translateX(1.2rem);
        }
        .menu__meta {
          font-size: 0.82rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--gray);
          font-weight: 600;
        }
        .menu__arrow {
          font-size: 1.4rem;
          color: var(--ink);
          opacity: 0;
          transform: translate(-8px, 8px);
          transition: opacity 0.4s ease, transform 0.5s var(--ease-out);
          text-align: right;
        }
        .menu__row:hover .menu__arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        .menu__preview {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 60;
          width: clamp(180px, 18vw, 260px);
          height: clamp(180px, 18vw, 260px);
          border-radius: 24px;
          background: var(--cream);
          pointer-events: none;
          overflow: hidden;
          box-shadow: 0 30px 60px -30px rgba(10, 10, 10, 0.35);
          will-change: transform;
        }
        .menu__preview img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 16%;
        }

        @media (max-width: 820px) {
          .menu__head {
            grid-template-columns: 1fr;
            align-items: start;
          }
          .menu__title,
          .menu__head .eyebrow,
          .menu__intro {
            grid-column: 1;
            justify-self: start;
          }
          .menu__intro {
            margin-top: 1rem;
          }
          .menu__link {
            grid-template-columns: 2.4rem 1fr;
          }
          .menu__arrow {
            display: none;
          }
          .menu__meta {
            display: none;
          }
          .menu__preview {
            display: none;
          }
          /* Touch can't hover — give a clear press state instead so tapping a
             category feels responsive. */
          .menu__row:active .menu__link::before {
            opacity: 1;
            transform: scaleY(1);
          }
          .menu__row:active .menu__name {
            transform: translateX(0.5rem);
          }
        }
      `}</style>
    </section>
  );
}
