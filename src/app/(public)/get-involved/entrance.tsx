"use client";

import { useEffect } from "react";
import { createEntranceObserver } from "../../../components/entrance-observer";
import styles from "./get-involved.module.css";

export function GetInvolvedEntrance() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("#main-content");
    if (!root) return;
    const entrances = createEntranceObserver({
      root,
      threshold: .12,
      setState(element, state) {
        element.classList.toggle(styles.waiting, state === "pending");
        element.classList.toggle(styles.revealed, state === "entered");
      },
    });
    entrances.watch(root.querySelectorAll<HTMLElement>("[data-involved-reveal]"));
    return entrances.disconnect;
  }, []);

  return null;
}
