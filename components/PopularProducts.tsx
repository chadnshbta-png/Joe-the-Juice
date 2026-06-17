"use client";

import { useEffect, useRef } from "react";
import { PRODUCTS } from "@/lib/site-data";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function PopularProducts() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: pinned horizontal scroll
      mm.add("(min-width: 821px)", () => {
        const getScrollLen = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        const tween = gsap.to(track, {
          x: () => -getScrollLen(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScrollLen()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // per-card image parallax as the track moves
        gsap.utils.toArray<HTMLElement>(".pcard__media img").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.18, xPercent: -4 },
            {
              scale: 1,
              xPercent: 4,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest(".pcard"),
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });

      // Mobile: reveal each stacked card as it actually scrolls into view,
      // so the section tells its story progressively instead of firing the
      // whole column at once.
      mm.add("(max-width: 820px)", () => {
        gsap.utils.toArray<HTMLElement>(".pcard").forEach((card) => {
          gsap.from(card, {
            opacity: 0,
            y: 36,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%" },
          });
        });
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section className="popular" ref={sectionRef} id="popular">
      <div className="popular__track" ref={trackRef}>
        <div className="popular__intro">
          <p className="eyebrow">Most popular</p>
          <h2 className="display popular__title">
            Crowd
            <br />
            favourites
          </h2>
          <p className="popular__sub">
            The ones you keep coming back for. Tap, add, and skip the line.
          </p>
          <a className="btn btn--lg" href="#menu">
            <span>Full menu</span>
          </a>
          <span className="popular__hint" aria-hidden="true">
            Scroll →
          </span>
        </div>

        {PRODUCTS.map((p, i) => (
          <article className="pcard" key={p.name}>
            <div className="pcard__media">
              <span className="pcard__index">
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="pcard__body">
              <span className="pcard__tag">{p.tag}</span>
              <h3 className="pcard__name">{p.name}</h3>
              <p className="pcard__desc">{p.desc}</p>
              <button className="btn pcard__add">
                <span>Add to basket</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <style jsx>{`
        .popular {
          background: var(--white);
          padding-block: clamp(4rem, 8vw, 8rem);
          overflow: hidden;
        }
        .popular__track {
          display: flex;
          align-items: stretch;
          gap: clamp(1.2rem, 2vw, 2rem);
          padding-inline: var(--gut);
          width: max-content;
          will-change: transform;
        }
        .popular__intro {
          flex: none;
          width: min(40vw, 30rem);
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-right: clamp(1rem, 3vw, 3rem);
        }
        .popular__title {
          font-size: clamp(1.8rem, 4.4vw, 3.9rem);
          margin-top: 1rem;
          letter-spacing: -0.015em;
          line-height: 0.96;
        }
        .popular__sub {
          margin-top: 1.4rem;
          max-width: 30ch;
          color: var(--ink-soft);
          font-size: 1.05rem;
        }
        .popular__intro .btn {
          align-self: flex-start;
          margin-top: 2rem;
        }
        .popular__hint {
          margin-top: 2.4rem;
          font-size: 0.72rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--gray);
          font-weight: 600;
        }
        .pcard {
          flex: none;
          width: clamp(20rem, 32vw, 27rem);
          display: flex;
          flex-direction: column;
          background: var(--paper);
          border-radius: 26px;
          overflow: hidden;
          transition: transform 0.6s var(--ease-out),
            box-shadow 0.6s var(--ease-out);
        }
        .pcard:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px -30px rgba(10, 10, 10, 0.28);
        }
        .pcard__media {
          position: relative;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background: var(--cream);
        }
        .pcard__media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          will-change: transform;
        }
        .pcard__index {
          position: absolute;
          top: 1rem;
          left: 1.1rem;
          z-index: 2;
          font-family: var(--font-head);
          font-weight: 800;
          font-size: 1rem;
          color: var(--ink);
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(6px);
          width: 2.4rem;
          height: 2.4rem;
          border-radius: 50%;
          display: grid;
          place-items: center;
        }
        .pcard__body {
          padding: clamp(1.4rem, 2vw, 2rem);
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .pcard__tag {
          font-size: 0.7rem;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: var(--pink-deep);
          font-weight: 700;
        }
        .pcard__name {
          font-family: var(--font-head);
          font-weight: 700;
          text-transform: uppercase;
          font-size: clamp(1.15rem, 1.6vw, 1.45rem);
          line-height: 1.04;
          margin-top: 0.7rem;
          letter-spacing: 0;
        }
        .pcard__desc {
          margin-top: 0.8rem;
          color: var(--ink-soft);
          font-size: 0.98rem;
          line-height: 1.5;
          flex: 1;
        }
        .pcard__add {
          align-self: flex-start;
          margin-top: 1.6rem;
          padding: 0.75em 1.4em;
          font-size: 0.85rem;
        }

        @media (max-width: 820px) {
          .popular__track {
            flex-direction: column;
            width: 100%;
            gap: 1.4rem;
          }
          .popular__intro {
            width: 100%;
            padding-right: 0;
            margin-bottom: 1rem;
          }
          .popular__hint {
            display: none;
          }
          .pcard {
            width: 100%;
            flex-direction: row;
          }
          .pcard__media {
            width: 42%;
            aspect-ratio: auto;
          }
          .pcard__body {
            width: 58%;
          }
        }
        @media (max-width: 540px) {
          .pcard {
            flex-direction: column;
          }
          .pcard__media {
            width: 100%;
            aspect-ratio: 4 / 3;
          }
          .pcard__body {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
