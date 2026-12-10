"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { YearbookCover } from "../../../../data/club-life-yearbook";
import { CoverFace } from "./cover";
import { useBookSwipe } from "./swipe";
import styles from "./yearbook.module.css";
import archive from "./archive.module.css";

function wrap(position: number, count: number) {
  return ((position % count) + count) % count;
}

function circularDistance(delta: number, count: number) {
  return wrap(delta + count / 2, count) - count / 2;
}

function paintArchive(orbit: HTMLDivElement | null, position: number, count: number) {
  if (!orbit) return;
  for (const book of orbit.querySelectorAll<HTMLElement>("[data-index]")) {
    const index = Number(book.dataset.index);
    const distance = count === 2 ? index - position : circularDistance(index - position, count);
    const depth = Math.abs(distance);
    const edge = count === 3 ? 1.5 : 1.85;
    const offset = count === 2 ? (index === 0 ? -.23 - .63 * position : .86 - .63 * position) : distance;
    book.style.setProperty("--offset", String(offset));
    book.style.setProperty("--depth", `${-55 * depth}px`);
    book.style.setProperty("--yaw", `${-18 * distance}deg`);
    book.style.setProperty("--scale", String(1 - .12 * depth));
    book.style.opacity = String(Math.min(1, Math.max(0, (edge - depth) / (edge - 1))));
  }
}

export function YearbookArchive({ editions, activeSlug, busy, error, onExplore }: {
  editions: readonly YearbookCover[];
  activeSlug: string;
  busy: boolean;
  error: string;
  onExplore: (slug: string) => void;
}) {
  const [selected, setSelected] = useState(0);
  const [windowCentre, setWindowCentre] = useState(0);
  const region = useRef<HTMLDivElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const travel = useRef({ position: 0, target: 0, frame: 0 });
  const count = editions.length;
  const current = editions[selected];
  const covers = editions.flatMap((edition, index) => {
    const slot = count === 2 ? index - windowCentre : circularDistance(index - windowCentre, count);
    return Math.abs(slot) <= 2 ? [{ edition, index, slot }] : [];
  });

  function goTo(target: number) {
    const track = travel.current;
    if (target === track.target) return;
    cancelAnimationFrame(track.frame);
    track.target = target;
    setSelected(wrap(target, count));

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      track.position = target;
      setWindowCentre(wrap(target, count));
      paintArchive(orbit.current, target, count);
      return;
    }

    const from = track.position;
    let start: number | undefined;
    function tick(time: number) {
      start ??= time;
      const progress = Math.min(1, (time - start) / 680);
      const eased = 1 - Math.pow(1 - progress, 3);
      track.position = from + (target - from) * eased;
      paintArchive(orbit.current, track.position, count);
      setWindowCentre(wrap(Math.round(track.position), count));
      if (progress < 1) track.frame = requestAnimationFrame(tick);
    }
    track.frame = requestAnimationFrame(tick);
  }

  function step(direction: -1 | 1) {
    const track = travel.current;
    if (count === 2) goTo(1 - track.target);
    else if (count > 2 && Math.abs(track.target + direction - track.position) < 1.9) goTo(track.target + direction);
  }

  useLayoutEffect(() => {
    // Seed new offstage neighbours at the live track position before they can paint.
    paintArchive(orbit.current, travel.current.position, count);
  }, [windowCentre, count]);

  useEffect(() => {
    const track = travel.current;
    function settleReducedMotion(event: MediaQueryListEvent) {
      if (!event.matches) return;
      cancelAnimationFrame(track.frame);
      track.position = track.target;
      paintArchive(orbit.current, track.target, count);
      setWindowCentre(wrap(track.target, count));
    }
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", settleReducedMotion);
    return () => {
      preference.removeEventListener("change", settleReducedMotion);
      cancelAnimationFrame(track.frame);
    };
  }, [count]);

  const swipe = useBookSwipe(step);

  return (
    <section className={archive.section} aria-labelledby="yearbook-archive-title">
      <header className={archive.heading} data-yearbook-entrance="">
        <p className="eyebrow">The collection</p>
        <h3 id="yearbook-archive-title">Through the <em>years.</em></h3>
        <p>Different chapters. One continuing story.</p>
      </header>

      <div
        ref={region}
        className={archive.exhibit}
        role="group"
        aria-label="Browse past yearbooks"
        tabIndex={-1}
        data-count={count === 2 ? "pair" : undefined}
        data-yearbook-entrance=""
        onKeyDown={(event) => {
          if (count < 2 || event.altKey || event.metaKey || event.ctrlKey ||
            !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          if (event.target instanceof Element && event.target.closest("[data-slot]")) {
            region.current?.focus({ preventScroll: true });
          }
          step(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className={archive.stage} {...swipe}>
          <div ref={orbit} className={archive.orbit}>
            {covers.map(({ edition, index, slot }) => {
              const concealed = Math.abs(slot) > 1;
              const centred = index === selected;
              return (
                <button
                  key={edition.id}
                  type="button"
                  className={archive.book}
                  data-index={index}
                  data-slot={slot}
                  aria-hidden={concealed || undefined}
                  tabIndex={concealed ? -1 : 0}
                  aria-current={centred || undefined}
                  aria-label={centred ? `Explore ${edition.year}, Volume ${edition.volume}` : `Select ${edition.year}, Volume ${edition.volume}`}
                  onClick={() => {
                    if (centred && !busy) onExplore(edition.slug);
                    else if (!centred) {
                      if (count === 2) goTo(index);
                      else goTo(travel.current.target + circularDistance(index - travel.current.target, count));
                    }
                  }}
                >
                  <CoverFace edition={edition} miniature />
                </button>
              );
            })}
          </div>
        </div>

        <div className={archive.controls} onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && region.current) region.current.dataset.yearbookEntrance = "complete";
        }}>
          {count > 1 && (
            <button type="button" className={styles.iconButton} aria-label="Previous archive edition" onClick={() => step(-1)}>
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}
          <div className={archive.selection}>
            <p aria-live="polite">{current.year} <span>· Volume {current.volume}</span></p>
            <button type="button" className={styles.bookButton} aria-disabled={busy} onClick={() => { if (!busy) onExplore(current.slug); }}>
              {current.slug === activeSlug ? "Continue reading this edition" : "Explore this edition"}
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
          {count > 1 && (
            <button type="button" className={styles.iconButton} aria-label="Next archive edition" onClick={() => step(1)}>
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>
        <p role="status" className={archive.status}>{error}</p>
      </div>
    </section>
  );
}
