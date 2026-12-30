import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export function SplitHeading({
  children,
  as: Tag = "h2",
  className = "",
  splitBy = "words,chars",
  stagger = 0.02,
  delay = 0,
}) {
  const textRef = useRef(null);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const split = new SplitType(el, { types: splitBy });
    const targets = splitBy.includes("chars") ? split.chars : split.words;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          stagger,
          delay,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    }, el);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [children, splitBy, stagger, delay]);

  return (
    <Tag ref={textRef} className={`overflow-hidden ${className}`}>
      {children}
    </Tag>
  );
}
