"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createEntranceObserver } from "../../../../components/entrance-observer";

export function YearbookEntrance({ children }: { children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const entrances = createEntranceObserver({
      root,
      threshold: .24,
      rootMargin: "-76px 0px 0px",
      viewportInset: 76,
      setState(cue, state) {
        cue.dataset.yearbookEntrance = state === "pending" || state === "entered" ? state : "";
      },
    });
    entrances.watch(root.querySelectorAll<HTMLElement>("[data-yearbook-entrance]"));
    return entrances.disconnect;
  }, []);

  return <div ref={section} className="shell">{children}</div>;
}
