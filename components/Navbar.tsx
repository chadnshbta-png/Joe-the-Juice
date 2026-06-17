"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";
import { NAV_LINKS } from "@/lib/site-data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { lenis?: Lenis }).lenis;
    document.documentElement.classList.toggle("is-menu-open", open);
    if (open) lenis?.stop();
    else lenis?.start();
    return () => {
      document.documentElement.classList.remove("is-menu-open");
      lenis?.start();
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav__inner container">
          <a className="nav__brand" href="#top" aria-label="Joe & The Juice home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/Logo.svg" alt="" width={40} height={40} />
            <span>
              Joe <em>&amp;</em> The Juice
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="btn nav__order" href="#menu">
              <span>Order</span>
            </a>
            <button
              className={`nav__burger ${open ? "is-open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`navmenu ${open ? "is-open" : ""}`}>
        <nav className="navmenu__links">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${0.08 + i * 0.06}s` }}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <a
          className="btn btn--pink btn--lg navmenu__cta"
          href="#menu"
          onClick={() => setOpen(false)}
        >
          <span>Order now</span>
        </a>
      </div>

      <style jsx>{`
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 90;
          transition: background 0.5s var(--ease-out),
            backdrop-filter 0.5s ease, padding 0.5s var(--ease-out),
            box-shadow 0.5s ease;
          padding-block: clamp(0.9rem, 2vw, 1.4rem);
        }
        .nav.is-scrolled {
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(16px) saturate(140%);
          -webkit-backdrop-filter: blur(16px) saturate(140%);
          box-shadow: 0 1px 0 rgba(10, 10, 10, 0.06);
          padding-block: 0.7rem;
        }
        .nav__inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }
        .nav__brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-head);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.01em;
          font-size: clamp(0.95rem, 1.3vw, 1.15rem);
        }
        .nav__brand :global(img) {
          width: clamp(34px, 3vw, 42px);
          height: auto;
        }
        .nav__brand em {
          color: var(--pink-deep);
          font-style: normal;
        }
        .nav__links {
          display: flex;
          gap: clamp(1.2rem, 2.4vw, 2.6rem);
          margin-left: auto;
          margin-right: 1.6rem;
        }
        .nav__links a {
          position: relative;
          font-size: 0.92rem;
          font-weight: 500;
          padding-block: 0.2rem;
        }
        .nav__links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -2px;
          height: 1.5px;
          width: 0;
          background: var(--ink);
          transition: width 0.4s var(--ease-out);
        }
        .nav__links a:hover::after {
          width: 100%;
        }
        .nav__actions {
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }
        .nav__order {
          padding: 0.7em 1.4em;
        }
        .nav__burger {
          display: none;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1.5px solid rgba(10, 10, 10, 0.18);
          position: relative;
        }
        .nav__burger span {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 18px;
          height: 1.6px;
          background: var(--ink);
          transition: transform 0.4s var(--ease-out), opacity 0.3s;
        }
        .nav__burger span:nth-child(1) {
          transform: translate(-50%, -4px);
        }
        .nav__burger span:nth-child(2) {
          transform: translate(-50%, 4px);
        }
        .nav__burger.is-open span:nth-child(1) {
          transform: translate(-50%, 0) rotate(45deg);
        }
        .nav__burger.is-open span:nth-child(2) {
          transform: translate(-50%, 0) rotate(-45deg);
        }

        .navmenu {
          position: fixed;
          inset: 0;
          z-index: 85;
          background: var(--cream);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 2rem;
          padding: var(--gut);
          clip-path: inset(0 0 100% 0);
          transition: clip-path 0.7s var(--ease-inout);
          pointer-events: none;
        }
        .navmenu.is-open {
          clip-path: inset(0 0 0 0);
          pointer-events: auto;
        }
        .navmenu__links {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .navmenu__links a {
          display: flex;
          align-items: baseline;
          gap: 1rem;
          font-family: var(--font-head);
          font-weight: 700;
          text-transform: uppercase;
          font-size: clamp(1.7rem, 7vw, 3rem);
          line-height: 1.1;
          color: var(--ink);
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.5s var(--ease-out),
            transform 0.6s var(--ease-out);
        }
        .navmenu.is-open .navmenu__links a {
          opacity: 1;
          transform: translateY(0);
        }
        .navmenu__links a span {
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--pink-deep);
        }
        .navmenu__cta {
          align-self: flex-start;
        }

        @media (max-width: 920px) {
          .nav__links {
            display: none;
          }
          .nav__order {
            display: none;
          }
          .nav__burger {
            display: block;
          }
          /* Keep the bar and menu out from under the notch / status bar now
             that the page paints edge-to-edge (viewport-fit: cover). */
          .nav {
            padding-top: max(
              clamp(0.9rem, 2vw, 1.4rem),
              env(safe-area-inset-top)
            );
          }
          .nav.is-scrolled {
            padding-top: max(0.7rem, env(safe-area-inset-top));
          }
          .navmenu {
            padding-top: max(var(--gut), calc(env(safe-area-inset-top) + 1.4rem));
            padding-bottom: max(
              var(--gut),
              calc(env(safe-area-inset-bottom) + 1.4rem)
            );
          }
        }
      `}</style>
    </>
  );
}
