"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createEntranceObserver } from "../../../components/entrance-observer";

const entryThreshold = .22;
const portraitThreshold = .62;

export function FellowshipEntrance({ children }: { children: ReactNode }) {
  const spread = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = spread.current;
    if (!root) return;
    const narrow = matchMedia("(max-width: 46rem)");
    const entrances = createEntranceObserver({
      root,
      threshold: [entryThreshold, portraitThreshold],
      thresholdFor: (cue) => cue.dataset.fellowshipEnter === "barbecue" && !narrow.matches && innerHeight >= 360
        ? portraitThreshold
        : entryThreshold,
      rootMargin: "-64px 0px -12px",
      viewportInset: 76,
      setState(cue, state) {
        if (state === "pending" || state === "entered") cue.dataset.fellowshipState = state;
        else delete cue.dataset.fellowshipState;
      },
    });
    entrances.watch(root.querySelectorAll<HTMLElement>("[data-fellowship-enter]"));
    return entrances.disconnect;
  }, []);

  return <div className="shell" ref={spread}>{children}</div>;
}
