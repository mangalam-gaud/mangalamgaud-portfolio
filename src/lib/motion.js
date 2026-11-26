import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

/**
 * Route-scoped GSAP choreography following greensock/gsap-skills & UI/UX Pro Max:
 * - `[data-clip-line]`: masked display-line entrance (`yPercent: 110 -> 0`, `power4.out`)
 * - `[data-hero]`: coordinated above-the-fold staggered entrance
 * - `[data-filter-item]`: immediate staggered entrance for filterable grids (Projects/Skills)
 * - `[data-reveal]`: independent scroll-triggered reveals (no master ScrollTrigger timeline)
 * - `[data-batch-item]`: ScrollTrigger.batch() for below-the-fold sections (safe onEnter/onEnterBack)
 * - `[data-bar-fill]`: scroll-triggered scaleX progress bars (compositor-only)
 * - `[data-scrub-spine]`: scroll-linked vertical progress spine via scaleY
 */
export function usePageChoreography(scope, deps = []) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const clipLines = root.querySelectorAll("[data-clip-line]");
        if (clipLines.length) {
          gsap.from(clipLines, {
            yPercent: 110,
            opacity: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: "power4.out",
            clearProps: "transform,opacity",
          });
        }

        const heroEls = root.querySelectorAll("[data-hero]");
        if (heroEls.length) {
          gsap.from(heroEls, {
            y: 22,
            opacity: 0,
            duration: 0.68,
            stagger: 0.07,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        }

        const filterItems = gsap.utils.toArray("[data-filter-item]", root);
        if (filterItems.length) {
          gsap.fromTo(
            filterItems,
            { opacity: 0, y: 20, scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.48,
              stagger: { each: 0.04, from: "start" },
              ease: "power2.out",
              clearProps: "transform,opacity",
            }
          );
        }

        gsap.utils.toArray("[data-reveal]", root).forEach((el) => {
          gsap.from(el, {
            y: 20,
            opacity: 0,
            duration: 0.56,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          });
        });

        const batchItems = gsap.utils.toArray("[data-batch-item]", root);
        if (batchItems.length) {
          gsap.from(batchItems, {
            opacity: 0,
            y: 20,
            scale: 0.98,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: {
              trigger: root.querySelector("[data-batch-container]") || batchItems[0],
              start: "top 88%",
              once: true,
            },
          });
        }

        gsap.utils.toArray("[data-bar-fill]", root).forEach((bar) => {
          gsap.from(bar, {
            scaleX: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: bar,
              start: "top 94%",
              once: true,
            },
          });
        });

        const spine = root.querySelector("[data-scrub-spine]");
        const spineContainer = root.querySelector("[data-scrub-container]");
        if (spine && spineContainer) {
          gsap.fromTo(
            spine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: spineContainer,
                start: "top 75%",
                end: "bottom 75%",
                scrub: 0.5,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

/**
 * Hardware-accelerated magnetic pull for focal CTAs.
 */
export function bindMagnetic(el, strength = 0.22) {
  if (typeof window === "undefined" || !el) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    const dx = Math.max(-8, Math.min(8, (e.clientX - r.left - r.width / 2) * strength));
    const dy = Math.max(-8, Math.min(8, (e.clientY - r.top - r.height / 2) * strength));
    xTo(dx);
    yTo(dy);
  };

  const onLeave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener("pointermove", onMove);
  el.addEventListener("pointerleave", onLeave);
  return () => {
    el.removeEventListener("pointermove", onMove);
    el.removeEventListener("pointerleave", onLeave);
    gsap.set(el, { clearProps: "x,y" });
  };
}
