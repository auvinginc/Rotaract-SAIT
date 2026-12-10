"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { createEntranceObserver } from "../../../components/entrance-observer";
import { PhotoSlot } from "../../../components/photo-slot";
import { clubLifeGrowth } from "../../../data/club-life";
import styles from "./growth.module.css";

const { eyebrow, heading, intro, topics } = clubLifeGrowth;
const tones = { pink: "", neutral: "tone-1", plum: styles.plum };

export function Growth() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const entrances = createEntranceObserver({
      root,
      threshold: .24,
      rootMargin: "-58px 0px -10px",
      viewportInset: 68,
      setState(cue, state) {
        cue.dataset.growthReveal = state === "pending" || state === "entered" ? state : "";
      },
    });
    entrances.watch(root.querySelectorAll<HTMLElement>("[data-growth-reveal]"));
    return entrances.disconnect;
  }, []);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % topics.length; break;
      case "ArrowUp": next = (index + topics.length - 1) % topics.length; break;
      case "Home": next = 0; break;
      case "End": next = topics.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    section.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <section ref={section} id="beyond-the-classroom" className={styles.section} aria-labelledby="growth-title">
      <div className="shell">
        <p className={`eyebrow ${styles.label}`} data-growth-reveal="">{eyebrow}</p>

        <div className={styles.layout}>
          <div className={styles.editorial}>
            <h2 id="growth-title" className={styles.title} data-growth-reveal="">
              <span>{heading[0]}</span>{" "}<em>{heading[1]}</em>
            </h2>
            <p className={styles.intro} data-growth-reveal="">{intro}</p>

            <div className={styles.topics} role="tablist" aria-label="Growth & Opportunity" aria-orientation="vertical">
              {topics.map((topic, index) => (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  id={`growth-tab-${topic.id}`}
                  aria-controls={`growth-panel-${topic.id}`}
                  aria-selected={index === active}
                  tabIndex={index === active ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => navigate(event, index)}
                  className={styles.topic}
                  data-growth-reveal=""
                >
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <span>{topic.title}</span>
                  <ArrowRight size={19} strokeWidth={1.45} aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className={styles.panels} data-growth-reveal="">
              {topics.map((topic, index) => (
                <div
                  key={topic.id}
                  id={`growth-panel-${topic.id}`}
                  role="tabpanel"
                  aria-labelledby={`growth-tab-${topic.id}`}
                  aria-hidden={index !== active}
                  tabIndex={index === active ? 0 : undefined}
                  className={styles.panel}
                >
                  <p>{topic.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.scene} data-growth-reveal="" aria-hidden="true">
            <div className={styles.ambient} />
            <div className={styles.sweep} />
            <div className={styles.frame}>
              {topics.map((topic, index) => (
                <div key={topic.id} className={styles.plate} data-active={index === active}>
                  <PhotoSlot label={topic.photoLabel} variant={`${styles.photo} ${tones[topic.tone]}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
