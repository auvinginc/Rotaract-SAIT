"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function YearbookEntrance({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const cues = root.querySelectorAll<HTMLElement>("[data-yearbook-entrance]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < .24 || !(target instanceof HTMLElement)) continue;
        target.dataset.yearbookEntrance = "entered";
        observer.unobserve(target);
      }
    }, { threshold: .24, rootMargin: "-76px 0px 0px" });

    cues.forEach((cue) => {
      if (cue.getBoundingClientRect().top < innerHeight) return;
      cue.dataset.yearbookEntrance = "pending";
      observer.observe(cue);
    });

    function clear() {
      observer.disconnect();
      cues.forEach((cue) => { cue.dataset.yearbookEntrance = ""; });
    }

    function handleMotion() {
      if (preference.matches) clear();
    }

    preference.addEventListener("change", handleMotion);
    return () => {
      preference.removeEventListener("change", handleMotion);
      clear();
    };
  }, []);

  return <div ref={section} className="shell">{children}</div>;
}
