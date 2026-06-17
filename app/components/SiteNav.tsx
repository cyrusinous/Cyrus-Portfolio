"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteNav() {
  const navRef = useRef<HTMLElement | null>(null);
  const activeOverrideRef = useRef<{ href: string; until: number } | null>(
    null,
  );
  const [activeHref, setActiveHref] = useState("#home");
  const [indicatorX, setIndicatorX] = useState(45);

  const activateLink = (href: string, link: HTMLAnchorElement) => {
    const nav = navRef.current;

    setActiveHref(href);

    if (!nav) {
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    setIndicatorX(linkRect.left - navRect.left + linkRect.width / 2);
  };

  useEffect(() => {
    const nav = navRef.current;

    if (!nav) {
      return;
    }

    const sections = navItems
      .map((item) => {
        const section = document.querySelector<HTMLElement>(item.href);
        const link = nav.querySelector<HTMLAnchorElement>(
          `[data-nav-href="${item.href}"]`,
        );
        return section && link ? { ...item, section, link } : null;
      })
      .filter(Boolean) as Array<
      (typeof navItems)[number] & {
        link: HTMLAnchorElement;
        section: HTMLElement;
      }
    >;

    const updateActive = () => {
      const activeOverride = activeOverrideRef.current;

      if (activeOverride && Date.now() < activeOverride.until) {
        const overrideLink = nav.querySelector<HTMLAnchorElement>(
          `[data-nav-href="${activeOverride.href}"]`,
        );

        if (overrideLink) {
          activateLink(activeOverride.href, overrideLink);
          return;
        }
      }

      activeOverrideRef.current = null;

      const viewportHeight = window.innerHeight;
      let nextActive = sections[0];
      let fallbackActive = sections[0];
      let strongestVisibility = 0;
      const probe = window.scrollY + Math.min(viewportHeight * 0.42, 360);

      for (const item of sections) {
        const rect = item.section.getBoundingClientRect();
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(viewportHeight, rect.bottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const visibilityScore = visibleHeight / viewportHeight;

        if (probe >= item.section.offsetTop) {
          fallbackActive = item;
        }

        if (visibilityScore > strongestVisibility) {
          strongestVisibility = visibilityScore;
          nextActive = item;
        }
      }

      if (strongestVisibility === 0) {
        nextActive = fallbackActive;
      }

      if (!nextActive) {
        return;
      }

      const navRect = nav.getBoundingClientRect();
      const linkRect = nextActive.link.getBoundingClientRect();

      setActiveHref(nextActive.href);
      setIndicatorX(linkRect.left - navRect.left + linkRect.width / 2);
    };

    updateActive();
    const indicatorTimer = window.setTimeout(updateActive, 120);
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);

    return () => {
      window.clearTimeout(indicatorTimer);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className="nav-shell pointer-events-auto mx-auto mt-6 flex w-fit items-center justify-center gap-1 rounded-full border border-white/10 bg-[#111017]/86 p-1.5 shadow-2xl shadow-black/50 backdrop-blur-xl"
    >
      <span
        className="nav-indicator"
        style={{ transform: `translate3d(${indicatorX - 15}px, 0, 0)` }}
        aria-hidden="true"
      />
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          data-nav-href={item.href}
          onClick={(event) => {
            activeOverrideRef.current = {
              href: item.href,
              until: Date.now() + 1600,
            };
            activateLink(item.href, event.currentTarget);
          }}
          className={`nav-link rounded-full px-5 py-2 text-sm font-bold text-white/78 transition hover:text-white ${
            activeHref === item.href ? "is-active" : ""
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}
