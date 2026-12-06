"use client";

import { useEffect } from "react";
import { createEntranceObserver } from "./entrance-observer";

export function RevealEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("#main-content");
    if (!root) return;
    const entrances = createEntranceObserver({
      root,
      threshold: .12,
      rootMargin: "0px 0px -6% 0px",
      setState(element, state) {
        element.toggleAttribute("data-reveal-pending", state === "pending");
        element.classList.toggle("is-revealed", state === "entered");
      },
    });
    entrances.watch(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    return entrances.disconnect;
  }, []);

  return null;
}
