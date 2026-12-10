"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createEntranceObserver, type EntranceState } from "../../../components/entrance-observer";
import styles from "./events.module.css";

const selector = "[data-event-reveal]";
const editorialGroups = new Set(["discovery-intro", "join"]);
const editorialInset = 64;

function eventCues(node: Element) {
  const cues = Array.from(node.querySelectorAll<HTMLElement>(selector));
  if (node instanceof HTMLElement && node.matches(selector)) cues.unshift(node);
  return cues;
}

export function EventMotion({ children }: { children: ReactNode }) {
  const page = useRef<HTMLElement>(null);
  const visited = useRef(new Set<string>());

  useEffect(() => {
    const root = page.current;
    if (!root) return;
    const seen = visited.current;
    function setState(element: HTMLElement, state: EntranceState, index: number) {
      const key = element.dataset.eventReveal ?? "";
      if (state === "entered" && key.startsWith("row:")) {
        element.style.setProperty("--event-reveal-delay", `${Math.min(index, 2) * 65}ms`);
      }
      if (state === "entered" || state === "settled") seen.add(key);
      element.toggleAttribute("data-event-pending", state === "pending");
      element.toggleAttribute("data-event-revealed", state === "entered");
    }

    const regular = createEntranceObserver({ root, threshold: .24, setState });
    const editorial = createEntranceObserver({
      root,
      threshold: .8,
      rootMargin: `0px 0px -${editorialInset}px 0px`,
      viewportInset: editorialInset,
      setState,
    });

    function isEditorial(element: HTMLElement) {
      return editorialGroups.has(element.dataset.eventReveal ?? "");
    }

    function watch(elements: HTMLElement[]) {
      const unvisited = elements.filter((element) => !seen.has(element.dataset.eventReveal ?? ""));
      editorial.watch(unvisited.filter(isEditorial));
      regular.watch(unvisited.filter((element) => !isEditorial(element)));
    }

    watch(eventCues(root));
    const changes = new MutationObserver((records) => {
      for (const { addedNodes, removedNodes } of records) {
        for (const node of removedNodes) {
          if (!(node instanceof Element)) continue;
          for (const cue of eventCues(node)) (isEditorial(cue) ? editorial : regular).forget(cue);
        }
        for (const node of addedNodes) {
          if (node instanceof Element && root.contains(node)) watch(eventCues(node));
        }
      }
    });
    changes.observe(root, { subtree: true, childList: true });

    return () => {
      changes.disconnect();
      regular.disconnect();
      editorial.disconnect();
    };
  }, []);

  return <main id="main-content" ref={page} className={styles.eventsPage}>{children}</main>;
}
