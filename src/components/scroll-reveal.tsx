"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const REVEAL_GROUP_SELECTORS = [
  ".cx-services-showcase__grid",
  ".cx-work-grid",
  ".cx-showcase-grid",
  ".cx-process-steps",
  ".cx-process-grid",
  ".cx-value-grid",
  ".cx-feature-grid",
  ".cx-market-grid",
].join(", ");

export function ScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Keep hero illustrations and showcase cards immediately visible (opacity: 1) so
      // images load and paint without waiting for scroll triggers or hydration reveals.
      const groups = gsap.utils.toArray<HTMLElement>(REVEAL_GROUP_SELECTORS);
      groups.forEach((group) => {
        const items = Array.from(group.children).filter(
          (child): child is HTMLElement => child instanceof HTMLElement
        );
        if (!items.length) return;

        gsap.from(items, {
          y: 10,
          duration: 0.35,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 95%",
            once: true,
          },
        });
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") {
      ScrollTrigger.refresh();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", onLoad);
      ctx.revert();
    };
  }, []);

  return null;
}
