"use client";

import { useEffect, useRef, useState } from "react";
import { heroPhotos } from "../data/club";
import { PhotoSlot } from "./photo-slot";
import styles from "./hero-photo-carousel.module.css";

export function HeroPhotoCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);
  const [featured, setFeatured] = useState(0);

  useEffect(() => {
    const list = track.current;
    if (!list || !("IntersectionObserver" in window) || !("registerProperty" in CSS) ||
        !CSS.supports("width", "calc(1px * sin(0deg))")) return;

    const desktop = window.matchMedia("(min-width: 56rem)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function syncRotation() {
      if (!list || list.dataset.rotation === "finished") return;

      if (!desktop.matches || reducedMotion.matches) {
        if (desktop.matches || list.dataset.rotation) list.dataset.rotation = "finished";
        return;
      }

      const canPlay = visible && !document.hidden;
      if (canPlay && !list.dataset.rotation) list.dataset.rotation = "started";
      list.toggleAttribute("data-paused", !canPlay);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      syncRotation();
    }, { threshold: .5 });

    observer.observe(list);
    desktop.addEventListener("change", syncRotation);
    reducedMotion.addEventListener("change", syncRotation);
    document.addEventListener("visibilitychange", syncRotation);

    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", syncRotation);
      reducedMotion.removeEventListener("change", syncRotation);
      document.removeEventListener("visibilitychange", syncRotation);
    };
  }, []);

  function featurePhoto(index: number) {
    const list = track.current;
    if (!list || list.dataset.rotation !== "finished") return;

    const current = Number.parseFloat(getComputedStyle(list).getPropertyValue("--rotaract-hero-orbit")) || 0;
    const target = -120 * index;
    const nearest = target + 360 * Math.round((current - target) / 360);
    list.style.setProperty("--rotaract-hero-orbit", `${nearest}deg`);
    setFeatured(index);
  }

  return (
    <div className={styles.stage} id="hero-photos">
      <ul
        ref={track}
        className={styles.track}
        aria-label="Rotaract SAIT photo gallery"
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          event.currentTarget.style.setProperty("--rotaract-hero-orbit", "-360deg");
          event.currentTarget.dataset.rotation = "finished";
        }}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (clientWidth) setPage(Math.max(0, Math.min(heroPhotos.length - 1, Math.round(scrollLeft / clientWidth))));
        }}
      >
        {heroPhotos.map(({ label, image }, index) => (
          <li className={styles.slide} key={label}>
            <PhotoSlot
              label={label}
              variant={styles.photo}
              image={image && { ...image, sizes: "(max-width: 895px) 92vw, (max-width: 86rem) 53vw, 700px" }}
            />
            <button
              className={styles.featureButton}
              type="button"
              aria-label={`Bring ${label} to the front`}
              aria-pressed={featured === index}
              onClick={() => featurePhoto(index)}
            />
          </li>
        ))}
      </ul>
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
