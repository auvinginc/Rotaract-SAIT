"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { heroPhotos } from "../data/club";
import { playHeroMotion } from "./hero-motion";
import { PhotoSlot } from "./photo-slot";
import styles from "./hero-photo-carousel.module.css";

const stepAngle = 360 / heroPhotos.length;
const hasMotion = heroPhotos.some((photo) => photo.type === "motion");

type CarouselControls = {
  feature: (index: number) => void;
  scrolled: () => void;
  toggleRotation: () => void;
  finishRotation: () => void;
};

export function HeroPhotoCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const controls = useRef<CarouselControls>(null);
  const visiblePage = useRef(0);
  const [page, setPage] = useState(0);
  const [featured, setFeatured] = useState(0);
  const [autoRotating, setAutoRotating] = useState(false);
  const [rotationPaused, setRotationPaused] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const list = element;

    const desktop = window.matchMedia("(min-width: 56rem)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canOrbit = "registerProperty" in CSS && CSS.supports("width", "calc(1px * sin(0deg))");
    const videos = Array.from(list.children, (slide) => slide.querySelector("video"));
    let visible = false;
    let userPaused = false;
    let active = -1;
    let frame = 0;
    let scrollTimer: number | undefined;
    let manualTarget: number | undefined;
    let stopMotion: (() => void) | undefined;
    let orbitTiming: { animation: Animation; dwellEnds: number[] } | undefined;

    function orbitAngle() {
      return Number.parseFloat(getComputedStyle(list).getPropertyValue("--rotaract-hero-orbit")) || 0;
    }

    function setActive(index: number) {
      if (active === index) return;
      active = index;
      stopMotion?.();
      const video = videos[index];
      if (video) {
        stopMotion = playHeroMotion(video, () => {
          stopMotion = undefined;
          const held = list.hasAttribute("data-motion-hold");
          list.removeAttribute("data-motion-hold");
          if (held && list.dataset.rotation === "started" && !list.hasAttribute("data-paused")) {
            queueOrbitCheck();
          }
        });
      }
    }

    function syncMobile() {
      const current = list.scrollLeft / list.clientWidth;
      const index = Math.round(current);
      setActive(Math.abs(list.scrollLeft - index * list.clientWidth) <= 2 ? index : -1);
    }

    // The CSS orbit already defines its dwell periods. Extend one only when its
    // active clip is still playing or waiting for a decoded frame.
    function holdForMotion(slot: number) {
      if (!stopMotion || list.dataset.rotation !== "started") return;
      if (!orbitTiming) {
        const animation = list.getAnimations()[0];
        const effect = animation?.effect;
        if (!(effect instanceof KeyframeEffect)) return;
        const duration = effect.getComputedTiming().duration;
        if (typeof duration !== "number") return;
        // Each dwell in the orbit CSS ends on the second keyframe of its pair.
        const dwellEnds = effect.getKeyframes()
          .filter((_, index) => index % 2 === 1)
          .map(({ computedOffset }) => duration * computedOffset);
        orbitTiming = { animation, dwellEnds };
      }
      const { animation, dwellEnds } = orbitTiming;
      const dwellEnd = dwellEnds[slot];
      const time = animation.currentTime;
      if (dwellEnd === undefined || typeof time !== "number") return;
      // Leave one frame of headroom so the clip stays on the centered slide.
      if (time >= dwellEnd - 18) {
        animation.currentTime = dwellEnd;
        list.setAttribute("data-motion-hold", "");
      }
    }

    function monitorOrbit() {
      frame = 0;
      const angle = orbitAngle();
      if (manualTarget !== undefined && Math.abs(angle - manualTarget) >= .15) {
        queueOrbitCheck();
        return;
      }
      manualTarget = undefined;
      const slot = Math.round(-angle / stepAngle);
      if (Math.abs(angle + slot * stepAngle) < .15) {
        const index = ((slot % heroPhotos.length) + heroPhotos.length) % heroPhotos.length;
        setFeatured(index);
        setActive(index);
        holdForMotion(slot);
      } else {
        setActive(-1);
      }
      if ((list.dataset.rotation === "started" && !list.hasAttribute("data-motion-hold")) || active === -1) {
        queueOrbitCheck();
      }
    }

    function queueOrbitCheck() {
      if (!frame) frame = requestAnimationFrame(monitorOrbit);
    }

    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      const canPlay = visible && !document.hidden && !reducedMotion.matches;
      if ((!desktop.matches || reducedMotion.matches) && list.dataset.rotation === "started") {
        list.dataset.rotation = "finished";
        setAutoRotating(false);
      }
      if (desktop.matches) {
        if (reducedMotion.matches && canOrbit) list.dataset.rotation = "finished";
        if (canPlay && canOrbit && !list.dataset.rotation) {
          list.dataset.rotation = "started";
          setAutoRotating(true);
        }
        list.toggleAttribute("data-paused", !canPlay || userPaused);
        if (hasMotion && canPlay && !userPaused) {
          if (canOrbit) queueOrbitCheck();
          else setActive(0);
        } else {
          stopMotion?.();
        }
      } else if (hasMotion && canPlay) {
        syncMobile();
      } else {
        stopMotion?.();
      }
    }

    controls.current = {
      scrolled() {
        if (desktop.matches) return;
        if (Math.abs(list.scrollLeft - active * list.clientWidth) > 2) setActive(-1);
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(sync, 90);
      },
      feature(index) {
        const current = orbitAngle();
        const target = -stepAngle * index;
        const nearest = target + 360 * Math.round((current - target) / 360);
        if (list.dataset.rotation === "started") {
          list.style.setProperty("--rotaract-hero-orbit", `${current}deg`);
          list.dataset.rotation = "finished";
          orbitAngle();
          setAutoRotating(false);
        }
        userPaused = false;
        setRotationPaused(false);
        manualTarget = nearest;
        if (Math.abs(current - nearest) >= .15) setActive(-1);
        list.style.setProperty("--rotaract-hero-orbit", `${nearest}deg`);
        setFeatured(index);
        sync();
      },
      toggleRotation() {
        userPaused = !userPaused;
        setRotationPaused(userPaused);
        sync();
      },
      finishRotation() {
        if (list.dataset.rotation !== "started") return;
        list.style.setProperty("--rotaract-hero-orbit", "-360deg");
        list.dataset.rotation = "finished";
        setAutoRotating(false);
        setFeatured(0);
        sync();
      },
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      sync();
    }, { threshold: .5 });

    observer.observe(list);
    desktop.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      stopMotion?.();
      cancelAnimationFrame(frame);
      window.clearTimeout(scrollTimer);
      controls.current = null;
      desktop.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div className={styles.stage} id="hero-photos">
      <ul
        ref={track}
        className={styles.track}
        aria-label="Rotaract SAIT photo gallery"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) controls.current?.finishRotation();
        }}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (!clientWidth) return;
          const next = Math.max(0, Math.min(heroPhotos.length - 1, Math.round(scrollLeft / clientWidth)));
          if (next !== visiblePage.current) {
            visiblePage.current = next;
            setPage(next);
          }
          if (hasMotion) controls.current?.scrolled();
        }}
      >
        {heroPhotos.map((photo, index) => (
          <li className={styles.slide} key={photo.label}>
            <PhotoSlot
              label={photo.label}
              variant={styles.photo}
              image={photo.image && { ...photo.image, sizes: "(max-width: 895px) 92vw, (max-width: 86rem) 53vw, 700px" }}
            >
              {photo.type === "motion" && (
                <video className={styles.motion} src={photo.video} muted playsInline preload="none" aria-hidden="true" />
              )}
            </PhotoSlot>
            <button
              className={styles.featureButton}
              type="button"
              aria-label={`Bring ${photo.label} to the front`}
              aria-pressed={featured === index}
              onClick={() => controls.current?.feature(index)}
            />
          </li>
        ))}
      </ul>
      {autoRotating && (
        <button
          className={styles.rotationToggle}
          type="button"
          aria-label={rotationPaused ? "Resume hero photo rotation" : "Pause hero photo rotation"}
          onClick={() => controls.current?.toggleRotation()}
        >
          {rotationPaused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
        </button>
      )}
      <div className={styles.pagination} role="group" aria-label="Choose a hero photo">
        {heroPhotos.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-label={`Show ${label}`}
            aria-current={page === index ? "true" : undefined}
            onClick={() => {
              const list = track.current;
              if (list) list.scrollTo({ left: index * list.clientWidth });
            }}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
