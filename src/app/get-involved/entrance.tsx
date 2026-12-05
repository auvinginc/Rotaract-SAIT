"use client";

import { useEffect } from "react";
import styles from "./get-involved.module.css";

export function GetInvolvedEntrance() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches || !("IntersectionObserver" in window)) return;

    const targets = document.querySelectorAll("[data-involved-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.12) continue;
        entry.target.classList.replace(styles.waiting, styles.revealed);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    // Read before adding classes so hydration does not interleave layout reads and writes.
    const pending = Array.from(targets).filter((target) => target.getBoundingClientRect().top >= window.innerHeight);
    pending.forEach((target) => {
      target.classList.add(styles.waiting);
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove(styles.waiting, styles.revealed));
    };
  }, []);

  return null;
}
