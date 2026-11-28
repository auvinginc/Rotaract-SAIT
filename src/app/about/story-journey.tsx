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
    let frame = 0;

    function paint() {
      frame = 0;
      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      const pageEnd = document.documentElement.scrollHeight - viewport;

      for (const brush of brushes) {
        const { top, height } = brush.getBoundingClientRect();
        if (!height) continue;

        const start = top + scroll - viewport * .89;
        const finish = Math.min(pageEnd, top + scroll + height * .5 - viewport * .42);
        const progress = Math.min(1, Math.max(0, (scroll - start) / Math.max(1, finish - start)));
        // The extra dash length keeps the round mask tip out of view at zero.
        const offset = (1.18 * (1 - progress)).toFixed(3);
        if (brush.style.getPropertyValue("--brush-offset") !== offset) {
          brush.style.setProperty("--brush-offset", offset);
        }
      }
    }

    const schedulePaint = () => {
      if (!frame && motion.matches) frame = window.requestAnimationFrame(paint);
    };

    const updateMotion = () => {
      entrances?.disconnect();
      journey.toggleAttribute("data-story-motion", motion.matches);
      if (!motion.matches) return;

      cues.forEach((cue) => {
        if (!cue.hasAttribute("data-story-entered")) entrances?.observe(cue);
      });
      schedulePaint();
    };

    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(schedulePaint);
    resize?.observe(journey);
    window.addEventListener("scroll", schedulePaint, { passive: true });
    window.addEventListener("resize", schedulePaint, { passive: true });
    motion.addEventListener("change", updateMotion);
    updateMotion();

    return () => {
      entrances?.disconnect();
      resize?.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedulePaint);
      window.removeEventListener("resize", schedulePaint);
      motion.removeEventListener("change", updateMotion);
      journey.removeAttribute("data-story-motion");
    };
  }, []);

  return <div className={`shell ${styles.journey}`} ref={journeyRef}>{children}</div>;
}
