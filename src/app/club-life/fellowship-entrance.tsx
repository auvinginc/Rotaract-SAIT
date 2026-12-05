"use client";

import { useEffect, useRef, type ReactNode } from "react";

const entryThreshold = .22;
const portraitThreshold = .62;

export function FellowshipEntrance({ children }: { children: ReactNode }) {
  const spread = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = spread.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const narrow = matchMedia("(max-width: 46rem)");
    const cues = root.querySelectorAll<HTMLElement>("[data-fellowship-enter]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (!(target instanceof HTMLElement)) continue;
        // The portrait sits higher on wide layouts. Wait until it is well into view
        // so that the landscape leads the assembly.
        const threshold = target.dataset.fellowshipEnter === "barbecue" && !narrow.matches && innerHeight >= 360
          ? portraitThreshold
          : entryThreshold;
        if (intersectionRatio < threshold) continue;
        target.dataset.fellowshipState = "entered";
        observer.unobserve(target);
      }
    }, { threshold: [entryThreshold, portraitThreshold], rootMargin: "-64px 0px -12px" });

    for (const cue of cues) {
      // A direct section visit or late hydration can already expose the content.
      // Keep it visible instead of hiding it for a replay.
      if (cue.getBoundingClientRect().top < innerHeight) continue;
      cue.dataset.fellowshipState = "pending";
      observer.observe(cue);
    }

    function finish() {
      observer.disconnect();
      cues.forEach((cue) => delete cue.dataset.fellowshipState);
    }

    function syncPreference() {
      if (preference.matches) finish();
    }

    preference.addEventListener("change", syncPreference);
    return () => {
      preference.removeEventListener("change", syncPreference);
      finish();
    };
  }, []);

  return <div className="shell" ref={spread}>{children}</div>;
}
