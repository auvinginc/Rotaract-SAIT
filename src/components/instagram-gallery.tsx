"use client";

import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { InstagramPost } from "../data/instagram";
import styles from "./instagram-section.module.css";

const kindLabels = {
  photo: "photo",
  carousel: "carousel",
  reel: "Reel",
  video: "video",
  post: "post",
};

type DataConnection = EventTarget & { saveData?: boolean };

export function InstagramGallery({ posts, fallback }: { posts: InstagramPost[]; fallback: ReactNode }) {
  const gallery = useRef<HTMLUListElement>(null);
  const galleryId = useId();
  const [activeUrl, setActiveUrl] = useState<string>();
  const [previewsPaused, setPreviewsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [failedVideos, setFailedVideos] = useState<string[]>([]);
  const visiblePosts = posts.filter((post): post is InstagramPost & { thumbnail: string } =>
    !!post.thumbnail && !failedImages.includes(post.thumbnail),
  );

  useEffect(() => {
    const list = gallery.current;
    const cards = list?.querySelectorAll<HTMLAnchorElement>("a[data-reel]");
    if (!list || !cards?.length || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedData = window.matchMedia("(prefers-reduced-data: reduce)");
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const intersections = new Map<Element, number>();

    function updatePlayback() {
      let next: string | undefined;
      if (!previewsPaused && !document.hidden && !motion.matches && !reducedData.matches && !connection?.saveData) {
        let highestRatio = .6;
        for (const card of cards ?? []) {
          const ratio = intersections.get(card) ?? 0;
          if (ratio > highestRatio) {
            highestRatio = ratio;
            next = card.dataset.reel;
          }
        }
      }

      const player = list?.querySelector("video");
      if (player && player.closest("a")?.dataset.reel !== next) player.pause();
      setActiveUrl(next);
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) intersections.set(entry.target, entry.intersectionRatio);
      updatePlayback();
    }, { threshold: [0, .6, .65, .75, .85, 1] });

    for (const card of cards) observer.observe(card);
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);
    reducedData.addEventListener("change", updatePlayback);
    connection?.addEventListener("change", updatePlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      motion.removeEventListener("change", updatePlayback);
      reducedData.removeEventListener("change", updatePlayback);
      connection?.removeEventListener("change", updatePlayback);
    };
  }, [posts, failedImages, failedVideos, previewsPaused]);

  if (!visiblePosts.length) return fallback;

  function moveGallery(direction: -1 | 1) {
    const list = gallery.current;
    const first = list?.firstElementChild;
    if (!list || !(first instanceof HTMLElement)) return;

    const maxScroll = list.scrollWidth - list.clientWidth;
    const positions = Array.from(list.children, (card) =>
      Math.min(maxScroll, (card as HTMLElement).offsetLeft - first.offsetLeft),
    );
    const current = list.scrollLeft;
    const next = direction === 1
      ? positions.find((position) => position > current + 3) ?? 0
      : positions.findLast((position) => position < current - 3) ?? maxScroll;

    list.scrollTo({ left: next });
  }

  return (
    <>
      <ul ref={gallery} id={galleryId} className={styles.gallery} aria-label="Rotaract SAIT Instagram posts">
        {visiblePosts.map((post, index) => {
          const thumbnail = post.thumbnail;
          const video = post.video && !failedVideos.includes(post.video) ? post.video : undefined;
          const description = post.alt || post.caption || `item ${index + 1}`;

          return (
            <li className={styles.card} key={post.url}>
              <a
                className={styles.media}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the Rotaract SAIT Instagram ${kindLabels[post.kind]}: ${description} (new tab)`}
                data-kind={post.kind}
                data-reel={video ? post.url : undefined}
              >
                <Image
                  src={thumbnail}
                  alt=""
                  sizes="(max-width: 40rem) 76vw, (max-width: 64rem) 44vw, (max-width: 84rem) 24vw, 295px"
                  fill
                  unoptimized={!thumbnail.startsWith("/")}
                  onError={() => setFailedImages((items) => [...items, thumbnail])}
                />
                {video && !previewsPaused && activeUrl === post.url && (
                  <video
                    className={styles.video}
                    src={video}
                    aria-hidden="true"
                    tabIndex={-1}
                    playsInline
                    muted
                    autoPlay
                    loop
                    preload="none"
                    onPlaying={(event) => { event.currentTarget.dataset.playing = ""; }}
                    onError={() => setFailedVideos((items) => [...items, video])}
                  />
                )}
                <span className={styles.overlay} aria-hidden="true"><Instagram size={30} strokeWidth={1.65} /></span>
              </a>
            </li>
          );
        })}
      </ul>
      <div className={styles.galleryActions}>
        {visiblePosts.length > 1 && (
          <div className={styles.galleryArrows} role="group" aria-label="Browse Instagram posts">
            <button type="button" aria-label="Previous Instagram post" aria-controls={galleryId} onClick={() => moveGallery(-1)}>
              <ChevronLeft size={20} aria-hidden />
            </button>
            <button type="button" aria-label="Next Instagram post" aria-controls={galleryId} onClick={() => moveGallery(1)}>
              <ChevronRight size={20} aria-hidden />
            </button>
          </div>
        )}
        {visiblePosts.some((post) => post.video && !failedVideos.includes(post.video)) && (
          <button className={styles.playbackToggle} type="button" onClick={() => setPreviewsPaused(!previewsPaused)}>
            {previewsPaused ? "Resume Reel previews" : "Pause Reel previews"}
          </button>
        )}
      </div>
    </>
  );
}
