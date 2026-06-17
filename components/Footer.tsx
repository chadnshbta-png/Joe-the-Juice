"use client";

import { useEffect, useRef } from "react";
import { FOOTER_GROUPS } from "@/lib/site-data";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer__wordmark span",
        { yPercent: 110 },
        {
          yPercent: 0,
          ease: "power4.out",
          duration: 1.2,
          stagger: 0.06,
          scrollTrigger: { trigger: ".footer__wordmark", start: "top 92%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  const word = "JOE & THE JUICE";

  return (
    <footer className="footer" ref={rootRef} id="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__lead">
            <a className="footer__brand" href="#top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo/Logo.svg" alt="Joe & The Juice" width={64} height={64} />
            </a>
            <p className="footer__tag">
              Where passion meets refreshment. Taste meets energy.
            </p>
            <a className="btn btn--pink btn--lg" href="#menu">
              <span>Order now</span>
            </a>
          </div>

          <nav className="footer__cols" aria-label="Footer">
            {FOOTER_GROUPS.map((g) => (
              <div className="footer__col" key={g.title}>
                <h4>{g.title}</h4>
                <ul>
                  {g.links.map((l) => (
                    <li key={l}>
                      <a href="#">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="footer__col">
              <h4>Follow us</h4>
              <ul>
                <li><a href="#">Instagram</a></li>
                <li><a href="#">TikTok</a></li>
                <li><a href="#">LinkedIn</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          {word.split("").map((ch, i) => (
            <span key={i}>{ch === " " ? " " : ch}</span>
          ))}
        </div>

        <div className="footer__bottom">
          <p>© 2026 Joe and the Juice. All rights reserved.</p>
          <ul className="footer__policies">
            <li><a href="#">Policies</a></li>
            <li><a href="#">Smiley Report</a></li>
            <li><a href="#">Do not sell my personal information</a></li>
          </ul>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--ink);
          color: var(--white);
          padding-top: clamp(4rem, 8vw, 8rem);
          padding-bottom: 2rem;
          overflow: hidden;
        }
        .footer__top {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: clamp(2.5rem, 5vw, 5rem);
          padding-bottom: clamp(3rem, 6vw, 6rem);
        }
        .footer__brand :global(img) {
          width: 64px;
          height: auto;
        }
        .footer__tag {
          margin-top: 1.4rem;
          max-width: 26ch;
          font-size: 1rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.7);
        }
        .footer__lead .btn {
          margin-top: 1.8rem;
        }
        .footer__cols {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.5rem;
        }
        .footer__col h4 {
          font-family: var(--font-body);
          font-size: 0.74rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--pink);
          font-weight: 700;
          margin-bottom: 1.1rem;
        }
        .footer__col ul {
          display: flex;
          flex-direction: column;
          gap: 0.7rem;
        }
        .footer__col a {
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.72);
          transition: color 0.3s ease;
        }
        .footer__col a:hover {
          color: var(--white);
        }
        .footer__wordmark {
          display: flex;
          justify-content: space-between;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          padding-top: clamp(1.5rem, 3vw, 3rem);
        }
        .footer__wordmark span {
          display: inline-block;
          font-family: var(--font-head);
          font-weight: 700;
          font-size: clamp(1.4rem, 7vw, 8.5rem);
          line-height: 0.92;
          letter-spacing: -0.015em;
          will-change: transform;
        }
        .footer__bottom {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem 2rem;
          justify-content: space-between;
          align-items: center;
          margin-top: 2rem;
          padding-top: 1.6rem;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          font-size: 0.82rem;
          color: rgba(255, 255, 255, 0.55);
        }
        .footer__policies {
          display: flex;
          flex-wrap: wrap;
          gap: 1.4rem;
        }
        .footer__policies a:hover {
          color: var(--white);
        }

        @media (max-width: 900px) {
          .footer__top {
            grid-template-columns: 1fr;
          }
          .footer__cols {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem 1.5rem;
          }
          /* Keep the bottom row above the home indicator. */
          .footer {
            padding-bottom: max(2rem, calc(env(safe-area-inset-bottom) + 1.2rem));
          }
          /* Roomier tap targets for the link columns on touch. */
          .footer__col a {
            display: inline-block;
            padding-block: 0.2rem;
          }
        }
      `}</style>
    </footer>
  );
}
