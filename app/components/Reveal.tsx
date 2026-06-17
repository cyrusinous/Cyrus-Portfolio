"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  as?: "div" | "section" | "article";
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "down" | "left" | "right" | "scale";
};

export function Reveal({
  as: Component = "div",
  children,
  className = "",
  delay = 0,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };
  const props = {
    className: `reveal reveal-${variant} ${className}`,
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  if (Component === "section") {
    return (
      <section ref={setRef} {...props}>
        {children}
      </section>
    );
  }

  if (Component === "article") {
    return (
      <article ref={setRef} {...props}>
        {children}
      </article>
    );
  }

  return (
    <div ref={setRef} {...props}>
      {children}
    </div>
  );
}
