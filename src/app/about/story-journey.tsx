"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./about.module.css";

export function StoryJourney({ children }: { children: ReactNode }) {
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const cues = journey.querySelectorAll("[data-story-reveal]");
    const entrances = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;

        target.setAttribute("data-story-entered", "");
        entrances?.unobserve(target);
      }
    }, { rootMargin: "0px 0px 24px", threshold: 0.04 });

    const brushes = Array.from(journey.querySelectorAll<SVGSVGElement>("[data-story-brush]"));
    let geometry: { start: number; distance: number }[] | undefined;
    const offsets = new Map<SVGSVGElement, string>();
    let frame = 0;
    let onScreen = typeof IntersectionObserver === "undefined";

    function paint() {
      frame = 0;
      if (!motion.matches || document.hidden) return;
      const scroll = window.scrollY;
      if (!geometry) {
        const viewport = window.innerHeight;
        const pageEnd = document.documentElement.scrollHeight - viewport;
        // Measure all SVGs together before writing any mask offsets.
        geometry = brushes.map((brush) => {
          const { top, height } = brush.getBoundingClientRect();
          const start = top + scroll - viewport * .89;
          const finish = Math.min(pageEnd, top + scroll + height * .5 - viewport * .42);
          return { start, distance: Math.max(1, finish - start) };
        });
      }

      for (const [index, brush] of brushes.entries()) {
        const { start, distance } = geometry[index];
        const progress = Math.min(1, Math.max(0, (scroll - start) / distance));
        // The extra dash length keeps the round mask tip out of view at zero.
        const offset = (1.18 * (1 - progress)).toFixed(3);
        if (offsets.get(brush) !== offset) {
          offsets.set(brush, offset);
          brush.style.setProperty("--brush-offset", offset);
        }
      }
    }

    const schedulePaint = () => {
      if (!frame && motion.matches && !document.hidden) frame = window.requestAnimationFrame(paint);
    };
    const onScroll = () => {
      if (onScreen) schedulePaint();
    };
    const invalidateGeometry = () => {
      geometry = undefined;
      onScroll();
    };
    const visibility = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      schedulePaint();
    });

    const updateMotion = () => {
      entrances?.disconnect();
      journey.toggleAttribute("data-story-motion", motion.matches);
      if (!motion.matches) {
        visibility?.disconnect();
        return;
      }

      visibility?.observe(journey);
      cues.forEach((cue) => {
        if (!cue.hasAttribute("data-story-entered")) entrances?.observe(cue);
      });
      schedulePaint();
    };

    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(invalidateGeometry);
    resize?.observe(journey);
    resize?.observe(document.documentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", invalidateGeometry, { passive: true });
    document.addEventListener("visibilitychange", invalidateGeometry);
    motion.addEventListener("change", updateMotion);
    updateMotion();

    return () => {
      entrances?.disconnect();
      visibility?.disconnect();
      resize?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", invalidateGeometry);
      document.removeEventListener("visibilitychange", invalidateGeometry);
      motion.removeEventListener("change", updateMotion);
      journey.removeAttribute("data-story-motion");
    };
  }, []);

  return <div className={`shell ${styles.journey}`} ref={journeyRef}>{children}</div>;
}
