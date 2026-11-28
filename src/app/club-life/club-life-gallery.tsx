"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { PhotoSlot } from "../../components/photo-slot";
import type { ClubLifePhoto } from "../../data/club-life";
import styles from "./club-life.module.css";

const motionPreference = "(prefers-reduced-motion: reduce)";
const orbitSpeed = -.0075;
const dragLimit = .19;
const entranceMs = 1150;

type Drag = { pointerId: number; startX: number; startY: number; lastX: number; lastTime: number; horizontal: boolean };

function wrap(value: number, period: number) {
  return ((value % period) + period) % period;
}

function subscribeVisibility(listener: () => void) {
  document.addEventListener("visibilitychange", listener);
  return () => document.removeEventListener("visibilitychange", listener);
}

function subscribeMotion(listener: () => void) {
  const preference = matchMedia(motionPreference);
  preference.addEventListener("change", listener);
  return () => preference.removeEventListener("change", listener);
}

const getPageVisibility = () => document.visibilityState === "visible";
const getReducedMotion = () => matchMedia(motionPreference).matches;
const initiallyFalse = () => false;

export function ClubLifeGallery({ photos, scrollLink }: { photos: ClubLifePhoto[]; scrollLink: ReactNode }) {
  const scene = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const velocity = useRef(0);
  const target = useRef<number | null>(null);
  const drag = useRef<Drag | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [coasting, setCoasting] = useState(false);
  const [inView, setInView] = useState(false);
  const [assembled, setAssembled] = useState(false);
  const pageVisible = useSyncExternalStore(subscribeVisibility, getPageVisibility, initiallyFalse);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, initiallyFalse);
  const count = photos.length;
  const spacing = 360 / Math.max(1, count);
  const canAnimate = count > 1 && inView && pageVisible && !reducedMotion;
  const rotating = canAnimate && assembled && !paused && !dragging;

  useEffect(() => {
    if (!scene.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= .18), { threshold: .18 });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setAssembled(true), entranceMs);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!canAnimate) {
      velocity.current = 0;
      return;
    }
    if (dragging || (!rotating && !coasting)) return;

    const exhibition = track.current;
    if (!exhibition) return;
    let frame = 0;
    let last = 0;
    function tick(time: number) {
      const elapsed = last ? Math.min(32, time - last) : 0;
      last = time;
      let finished = false;
      let nextAngle = angle.current;
      if (target.current !== null) {
        const remaining = target.current - nextAngle;
        nextAngle += remaining * (1 - Math.exp(-elapsed / 104));
        if (Math.abs(remaining) < .22) {
          nextAngle = target.current;
          target.current = null;
          finished = true;
        }
      } else {
        const pace = rotating ? orbitSpeed : 0;
        velocity.current = pace + (velocity.current - pace) * Math.exp(-elapsed / 315);
        nextAngle += velocity.current * elapsed;
        if (coasting && Math.abs(velocity.current - pace) < .001) finished = true;
      }

      angle.current = target.current === null ? wrap(nextAngle, 360) : nextAngle;
      exhibition?.style.setProperty("--turn", String(angle.current));
      if (finished) {
        setCoasting(false);
        if (!rotating) return;
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [canAnimate, coasting, dragging, rotating]);

  function browse(direction: number) {
    if (count < 2) return;
    const destination = (Math.round((target.current ?? angle.current) / spacing) - direction) * spacing;
    const index = wrap(Math.round(-destination / spacing), count);
    setAnnouncement(`Photo ${index + 1} of ${count}. ${photos[index].alt}`);
    velocity.current = 0;
    if (!canAnimate) {
      target.current = null;
      angle.current = wrap(destination, 360);
      track.current?.style.setProperty("--turn", String(angle.current));
      return;
    }
    target.current = destination;
    setCoasting(true);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (count < 2 || reducedMotion || !event.isPrimary || event.button !== 0) return;
    drag.current = {
      pointerId: event.pointerId, startX: event.clientX, startY: event.clientY,
      lastX: event.clientX, lastTime: event.timeStamp, horizontal: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    target.current = null;
    velocity.current = 0;
    setCoasting(false);
    setDragging(true);
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    if (!gesture.horizontal) {
      const horizontal = Math.abs(event.clientX - gesture.startX);
      const vertical = Math.abs(event.clientY - gesture.startY);
      if (horizontal < 6 || horizontal <= vertical) return;
      gesture.horizontal = true;
    }

    const degreesPerPixel = 190 / Math.min(1120, Math.max(320, event.currentTarget.clientWidth));
    const delta = (event.clientX - gesture.lastX) * degreesPerPixel;
    const elapsed = Math.max(10, event.timeStamp - gesture.lastTime);
    const impulse = Math.max(-dragLimit, Math.min(dragLimit, delta / elapsed));
    velocity.current = velocity.current * .35 + impulse * .65;
    gesture.lastX = event.clientX;
    gesture.lastTime = event.timeStamp;
    angle.current = wrap(angle.current + delta, 360);
    track.current?.style.setProperty("--turn", String(angle.current));
  }

  function endDrag(event: PointerEvent<HTMLDivElement>, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    drag.current = null;
    if (cancelled || event.timeStamp - gesture.lastTime > 95) velocity.current = 0;
    if (gesture.horizontal && Math.abs(velocity.current) >= .001) setCoasting(true);
    setDragging(false);
  }

  return (
    <div className={styles.exhibition}>
      <div className={styles.viewport}>
        <div
          ref={scene}
          className={styles.scene}
          role="group"
          aria-label="Rotating Club Life photographs"
          aria-describedby={count > 1 ? "club-life-controls" : undefined}
          tabIndex={count > 1 ? 0 : undefined}
          style={{ "--orbit-step": Math.min(60, spacing) } as CSSProperties}
          data-dragging={dragging}
          data-rotating={rotating}
          data-single={count === 1}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={(event) => endDrag(event)}
          onPointerCancel={(event) => endDrag(event, true)}
          onLostPointerCapture={(event) => endDrag(event, true)}
          onKeyDown={(event) => {
            if (count < 2 || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
            event.preventDefault();
            browse(event.key === "ArrowRight" ? 1 : -1);
          }}
        >
          {count ? (
            <div className={styles.track} ref={track}>
              {photos.map((photo, index) => (
                <figure key={photo.id} className={styles.card} style={{
                  "--station": index * spacing,
                  "--frame-index": index,
                  "--focal-desktop": photo.focalPoint.desktop,
                  "--focal-mobile": photo.focalPoint.mobile,
                } as CSSProperties}>
                  <div className={styles.print}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 40rem) 54vw, (max-width: 84rem) 39vw, 505px"
                      preload={index === 0} loading={index === 0 ? undefined : "eager"}
                      fetchPriority={index === 0 ? undefined : "low"} draggable={false} />
                  </div>
                  {photo.caption && <figcaption className="sr-only">{photo.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : <PhotoSlot label="Club Life photographs" variant={styles.emptyPhoto} />}
        </div>
      </div>
      <div className={`shell ${styles.tools}`}>
        {scrollLink}
        {count > 1 && (
          <div className={styles.controls} role="group" aria-label="Browse Club Life photographs">
            <span className="sr-only" id="club-life-controls">Use the left and right arrow keys to browse the photographs.</span>
            <button className="sr-only focus:not-sr-only motion-reduce:not-sr-only" type="button" aria-label="Previous photograph" onClick={() => browse(-1)}><ChevronLeft size={17} aria-hidden /></button>
            <button className="sr-only focus:not-sr-only motion-reduce:not-sr-only" type="button" aria-label="Next photograph" onClick={() => browse(1)}><ChevronRight size={17} aria-hidden /></button>
            {!reducedMotion && (
              <button type="button" aria-label={paused ? "Play orbit" : "Pause orbit"} onClick={() => {
                target.current = null;
                velocity.current = 0;
                setCoasting(false);
                setPaused(!paused);
              }}>
                {paused ? <Play size={16} strokeWidth={1.6} aria-hidden /> : <Pause size={16} strokeWidth={1.6} aria-hidden />}
              </button>
            )}
            <span className="sr-only" role="status">{announcement}</span>
          </div>
        )}
      </div>
    </div>
  );
}
