"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { ClubLifePhoto } from "../../../data/club-life";
import styles from "./club-life.module.css";

const foreground = [
  { id: "left-upper", x: 12, y: 29, shoulder: 16, edge: 8, width: 29, limit: "31rem", tilt: 14, ratio: 1.44, seconds: 83, phase: .372 },
  { id: "left-lower", x: 19, y: 75, shoulder: 22, edge: 13, width: 23.5, limit: "25rem", tilt: 11, ratio: 1.38, seconds: 83, phase: .653 },
  { id: "right-upper", x: 75, y: 15, shoulder: 75, edge: 93, width: 24, limit: "26rem", tilt: -13, ratio: 1.65, seconds: 89, phase: .287 },
  { id: "right-middle", x: 93, y: 41, shoulder: 88, edge: 94, width: 24, limit: "26rem", tilt: -14, ratio: 1.56, seconds: 89, phase: .445 },
  { id: "right-lower", x: 81, y: 75, shoulder: 78, edge: 85, width: 26, limit: "28rem", tilt: -8, ratio: 1.61, seconds: 89, phase: .653 },
];

const background = [
  { id: "rear-top-left", x: 3, y: 5, width: 17, tilt: 16, seconds: 164, phase: .162, reverse: false },
  { id: "rear-top", x: 33, y: 5, width: 16, tilt: 8, seconds: 158, phase: .38, reverse: false },
  { id: "rear-top-right", x: 99, y: 8, width: 13, tilt: -10, seconds: 174, phase: .86, reverse: false },
  { id: "rear-left", x: 0, y: 64, width: 16, tilt: 17, seconds: 169, phase: .855, reverse: true },
  { id: "rear-bottom-left", x: 33, y: 94, width: 16, tilt: 13, seconds: 153, phase: .62, reverse: true },
  { id: "rear-bottom-right", x: 63, y: 104, width: 15, tilt: -12, seconds: 153, phase: .402, reverse: true },
];

const motionPreference = "(prefers-reduced-motion: reduce)";
const initialFalse = () => false;
const pageIsVisible = () => document.visibilityState === "visible";
const prefersReduced = () => matchMedia(motionPreference).matches;

function subscribeVisibility(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

function subscribeMotion(listener: () => void) {
  const preference = matchMedia(motionPreference);
  preference.addEventListener("change", listener);
  return () => preference.removeEventListener("change", listener);
}

export function ClubLifePhotoField({ photos }: { photos: ClubLifePhoto[] }) {
  const field = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [replacements, setReplacements] = useState<Record<number, number>>({});
  const visible = useSyncExternalStore(subscribeVisibility, pageIsVisible, initialFalse);
  const reduced = useSyncExternalStore(subscribeMotion, prefersReduced, initialFalse);
  const playing = inView && visible && !paused && !reduced;
  const near = foreground.slice(0, photos.length);
  const far = photos.length > 1 ? background : [];

  useEffect(() => {
    if (!field.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(field.current);
    return () => observer.disconnect();
  }, []);

  function advance(lane: number) {
    if (photos.length < 2) return;
    setReplacements((previous) => {
      const current = (previous[lane] ?? lane) % photos.length;
      const occupied = new Set(near.map((_, index) => (previous[index] ?? index) % photos.length));
      for (let step = 1; step < photos.length; step++) {
        const candidate = (current + step) % photos.length;
        if (lane >= foreground.length || !occupied.has(candidate)) return { ...previous, [lane]: candidate };
      }
      return previous;
    });
  }

  return (
    <>
      <div className={styles.photoField} ref={field} data-playing={playing}>
        <div className={styles.rearField} aria-hidden="true">
          {far.map((lane, index) => {
            const id = foreground.length + index;
            const photo = photos[(replacements[id] ?? id) % photos.length];
            return (
              <div key={lane.id} className={styles.rearPhoto} data-photo-position={lane.id} data-reverse={lane.reverse} style={{
                "--home-x": lane.x, "--home-y": lane.y, "--width": lane.width,
                "--tilt": `${lane.tilt}deg`, "--duration": `${lane.seconds}s`, "--delay": `${-lane.seconds * lane.phase}s`,
              } as CSSProperties} onAnimationIteration={() => advance(id)}>
                <div className={styles.photoSurface}>
                  <Image src={photo.src} alt="" fill sizes="(max-width: 48rem) 33vw, (max-width: 75rem) 23vw, 17vw" fetchPriority="low" draggable={false}
                    style={{ "--focal-desktop": photo.focalPoint.desktop, "--focal-mobile": photo.focalPoint.mobile } as CSSProperties} />
                </div>
              </div>
            );
          })}
        </div>
        {near.map((lane, index) => {
          const photo = photos[(replacements[index] ?? index) % photos.length];
          return (
            <figure key={lane.id} className={styles.floatingPhoto} data-photo-position={lane.id} data-side={lane.id.startsWith("left") ? "left" : "right"} style={{
              "--home-x": lane.x, "--home-y": lane.y, "--shoulder": lane.shoulder, "--edge": lane.edge,
              "--width": lane.width, "--max-width": lane.limit, "--aspect": lane.ratio, "--tilt": `${lane.tilt}deg`,
              "--seconds": lane.seconds, "--phase": lane.phase, "--arrival-delay": `${.12 + index * .055}s`,
              "--focal-desktop": photo.focalPoint.desktop, "--focal-mobile": photo.focalPoint.mobile,
            } as CSSProperties} onAnimationIteration={() => {
              // Swap photos only on paths that leave the stage before looping.
              if ((lane.id === "left-upper" || lane.id === "right-lower") && matchMedia("(width < 40rem)").matches) return;
              advance(index);
            }}>
              <div className={styles.photoSurface}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 40rem) 65vw, (max-width: 48rem) 52vw, (max-width: 75rem) 36vw, 29vw"
                  preload={index === 0 && replacements[index] === undefined}
                  loading={index === 3 ? "lazy" : index === 0 && replacements[index] === undefined ? undefined : "eager"} draggable={false} />
              </div>
              {photo.caption && <figcaption className="sr-only">{photo.caption}</figcaption>}
            </figure>
          );
        })}
      </div>
      {photos.length > 0 && !reduced && (
        <button className={styles.playback} type="button" aria-label={paused ? "Play photo motion" : "Pause photo motion"} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={18} strokeWidth={1.7} aria-hidden /> : <Pause size={18} strokeWidth={2} aria-hidden />}
        </button>
      )}
    </>
  );
}
