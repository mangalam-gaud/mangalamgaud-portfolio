import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };

/**
 * Coordinates GSAP ScrollTrigger parallax & kinetic entrances without ever holding
 * below-the-fold sections invisible at opacity: 0.
 * - [data-hero]: smooth upward settle
 * - [data-parallax-y="N"]: multi-plane vertical scroll parallax
 * - [data-parallax-img]: scrubbed internal frame crop parallax (safe bleed scaling)
 * - [data-parallax-tilt]: subtle scroll-scrubbed rotation alignment
 * - [data-bar-fill]: scroll-triggered scaleX meter bar
 * - [data-scrub-spine]: scroll-linked vertical spine
 * - [data-count-to]: animated count-up telemetry
 */
export function usePageChoreography(scope, deps = []) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return undefined;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroEls = gsap.utils.toArray("[data-hero]", root);
        if (heroEls.length) {
          gsap.fromTo(
            heroEls,
            { y: 18 },
            {
              y: 0,
              duration: 0.55,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }

        gsap.utils.toArray("[data-parallax-y]", root).forEach((el) => {
          const speed = Number(el.getAttribute("data-parallax-y")) || -36;
          gsap.fromTo(
            el,
            { y: -speed * 0.45 },
            {
              y: speed,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        });

        gsap.utils.toArray("[data-parallax-img]", root).forEach((img) => {
          const trigger = img.closest("[data-parallax-frame]") || img.parentElement;
          gsap.fromTo(
            img,
            { yPercent: -2.2, scale: 1.06 },
            {
              yPercent: 2.2,
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
              },
            }
          );
        });

        gsap.utils.toArray("[data-parallax-tilt]", root).forEach((card) => {
          const deg = Number(card.getAttribute("data-parallax-tilt")) || 0;
          gsap.fromTo(
            card,
            { y: 16, rotation: deg * 1.4 },
            {
              y: 0,
              rotation: deg,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 95%",
                end: "center 55%",
                scrub: 0.65,
              },
            }
          );
        });

        gsap.utils.toArray("[data-bar-fill]", root).forEach((bar) => {
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: bar,
                start: "top 94%",
                once: true,
              },
            }
          );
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

        gsap.utils.toArray("[data-count-to]", root).forEach((node) => {
          const targetVal = Number(node.getAttribute("data-count-to"));
          const decimals = Number(node.getAttribute("data-count-decimals") || 0);
          const suffix = node.getAttribute("data-count-suffix") || "";
          if (!Number.isFinite(targetVal)) return;

          const state = { val: 0 };
          gsap.to(state, {
            val: targetVal,
            duration: 1.0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: node,
              start: "top 92%",
              once: true,
            },
            onUpdate: () => {
              node.textContent = state.val.toFixed(decimals) + suffix;
            },
            onComplete: () => {
              node.textContent = targetVal.toFixed(decimals) + suffix;
            },
          });
        });

        gsap.utils.toArray("[data-reveal]", root).forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18 },
            {
              y: 0,
              duration: 0.45,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                once: true,
              },
            }
          );
        });
      });

      const timer = window.setTimeout(() => ScrollTrigger.refresh(), 90);
      return () => {
        window.clearTimeout(timer);
        mm.revert();
      };
    },
    { scope, dependencies: deps, revertOnUpdate: true }
  );
}

/**
 * StrictMode-safe micro-lift when filter tabs switch cleanly.
 */
export function useFilterReveal(scope, dep) {
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return undefined;
    }
    const root = scope.current;
    if (!root || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray("[data-filter-item]", root);
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 12 },
        {
          y: 0,
          duration: 0.32,
          stagger: { each: 0.025, from: "start" },
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, scope);

    return () => ctx.revert();
  }, [dep, scope]);
}

/**
 * Tactile spring magnetic offset for primary CTA pills.
 */
export function useMagnetic(ref, strength = 0.2) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return undefined;

    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return undefined;

    const xTo = gsap.quickTo(el, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      xTo((e.clientX - (rect.left + rect.width / 2)) * strength);
      yTo((e.clientY - (rect.top + rect.height / 2)) * strength);
    };

    const onLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.5)" });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [ref, strength]);
}
