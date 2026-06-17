"use client";

import { useEffect } from "react";
import Lenis from "lenis";

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

export function MotionRuntime() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");

    const lenis = new Lenis({
      duration: 1.18,
      easing: easeOutCubic,
      smoothWheel: true,
      wheelMultiplier: 0.86,
    });

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal"),
    );
    const projectFrames = Array.from(
      document.querySelectorAll<HTMLElement>(".project-frame"),
    );
    const aboutStatement =
      document.querySelector<HTMLElement>(".about-statement");
    const aboutLetters = Array.from(
      document.querySelectorAll<HTMLElement>(".about-letter"),
    );

    const updateMotion = () => {
      const viewportHeight = window.innerHeight;

      for (const element of revealElements) {
        const rect = element.getBoundingClientRect();
        const isVisible = rect.top < viewportHeight * 0.86 && rect.bottom > 0;
        element.classList.toggle("is-visible", isVisible);
      }

      for (const frame of projectFrames) {
        const rect = frame.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const offset = (center - viewportHeight / 2) / viewportHeight;
        const previewY = Math.max(-22, Math.min(22, offset * -32));
        frame.style.setProperty("--preview-y", `${previewY.toFixed(2)}px`);
      }

      if (aboutStatement && aboutLetters.length > 0) {
        const rect = aboutStatement.getBoundingClientRect();
        const start = viewportHeight * 0.82;
        const end = viewportHeight * 0.24;
        const progress = Math.max(
          0,
          Math.min(1, (start - rect.top) / (start - end)),
        );
        const finalLetterStart = 0.82;
        const fadeWindow = 0.16;

        aboutLetters.forEach((letter, index) => {
          const activation =
            aboutLetters.length <= 1
              ? 0
              : (index / (aboutLetters.length - 1)) * finalLetterStart;
          const letterProgress = Math.max(
            0,
            Math.min(1, (progress - activation) / fadeWindow),
          );
          const shade = Math.round(128 + letterProgress * 127);
          letter.style.color = `rgb(${shade}, ${shade}, ${shade})`;
        });
      }
    };

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      updateMotion();
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);
    updateMotion();

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');

      if (!anchor) {
        return;
      }

      const id = anchor.getAttribute("href");
      const destination = id ? document.querySelector<HTMLElement>(id) : null;

      if (!destination) {
        return;
      }

      event.preventDefault();
      lenis.scrollTo(destination, {
        duration: 1.15,
        easing: easeOutCubic,
        offset: -82,
      });
    };

    window.addEventListener("click", handleClick);
    window.addEventListener("resize", updateMotion);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("resize", updateMotion);
      lenis.destroy();
      root.classList.remove("motion-ready");
    };
  }, []);

  return <span aria-hidden="true" className="motion-runtime-marker hidden" />;
}
