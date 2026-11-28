"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./events.module.css";

const selector = "[data-event-reveal]";
const editorialGroups = new Set(["discovery-intro", "join"]);
const editorialThreshold = .8;
const editorialInset = 64;

function canRevealEditorialGroup(height: number) {
  return height * editorialThreshold <= window.innerHeight - editorialInset;
}

export function EventMotion({ children }: { children: ReactNode }) {
  const page = useRef<HTMLElement>(null);
  const visited = useRef(new Set<string>());

  useEffect(() => {
    const root = page.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let editorialObserver: IntersectionObserver | undefined;
    let changes: MutationObserver | undefined;
    const seen = visited.current;

    function observe(element: Element) {
      const key = element.getAttribute("data-event-reveal");
      if (!key || seen.has(key)) return;
      if (!editorialGroups.has(key)) {
        observer?.observe(element);
        return;
      }

      const { top, height } = element.getBoundingClientRect();
      // Content already on screen during hydration must stay visible.
      if (top < window.innerHeight || !canRevealEditorialGroup(height)) {
        seen.add(key);
        return;
      }
      element.setAttribute("data-event-pending", "");
      editorialObserver?.observe(element);
    }

    function unobserve(element: Element) {
      observer?.unobserve(element);
      editorialObserver?.unobserve(element);
    }

    function stop() {
      observer?.disconnect();
      editorialObserver?.disconnect();
      changes?.disconnect();
      root?.querySelectorAll("[data-event-pending]").forEach((element) => element.removeAttribute("data-event-pending"));
    }

    function showWithoutAnimation(element: Element) {
      unobserve(element);
      const key = element.getAttribute("data-event-reveal");
      if (key) seen.add(key);
      element.removeAttribute("data-event-pending");
    }

    function showFocusedGroup(event: FocusEvent) {
      const group = event.target instanceof Element && event.target.closest("[data-event-pending]");
      if (group) showWithoutAnimation(group);
    }

    function handleResize() {
      root?.querySelectorAll("[data-event-pending]").forEach((element) => {
        if (!canRevealEditorialGroup(element.getBoundingClientRect().height)) showWithoutAnimation(element);
      });
    }

    function start() {
      stop();
      if (!root || preference.matches) return;
      const reveal = (threshold: number): IntersectionObserverCallback => (entries, activeObserver) => {
        let rowIndex = 0;
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio < threshold || !root.contains(target) || !(target instanceof HTMLElement)) continue;
          const key = target.dataset.eventReveal;
          activeObserver.unobserve(target);
          if (!key || seen.has(key)) continue;
          if (key.startsWith("row:")) {
            target.style.setProperty("--event-reveal-delay", `${Math.min(rowIndex++, 2) * 65}ms`);
          }
          seen.add(key);
          target.removeAttribute("data-event-pending");
          target.setAttribute("data-event-revealed", "");
        }
      };
      observer = new IntersectionObserver(reveal(.24), { threshold: .24 });
      // Wait for the composition to enter, with room below it to see the reveal.
      editorialObserver = new IntersectionObserver(reveal(editorialThreshold), {
        threshold: editorialThreshold,
        rootMargin: `0px 0px -${editorialInset}px 0px`,
      });
      root.querySelectorAll(selector).forEach(observe);
      changes = new MutationObserver((records) => {
        for (const { addedNodes, removedNodes } of records) {
          for (const node of removedNodes) {
            if (!(node instanceof Element)) continue;
            if (node.matches(selector)) unobserve(node);
            node.querySelectorAll(selector).forEach(unobserve);
          }
          for (const node of addedNodes) {
            if (!(node instanceof Element) || !root.contains(node)) continue;
            if (node.matches(selector)) observe(node);
            node.querySelectorAll(selector).forEach(observe);
          }
        }
      });
      changes.observe(root, { subtree: true, childList: true });
    }

    start();
    preference.addEventListener("change", start);
    window.addEventListener("resize", handleResize);
    root.addEventListener("focusin", showFocusedGroup);
    return () => {
      stop();
      preference.removeEventListener("change", start);
      window.removeEventListener("resize", handleResize);
      root.removeEventListener("focusin", showFocusedGroup);
    };
  }, []);

  return <main id="main-content" ref={page} className={styles.eventsPage}>{children}</main>;
}
