"use client";

import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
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

export function InstagramGallery({ posts }: { posts: InstagramPost[] }) {
  const gallery = useRef<HTMLUListElement>(null);
  const galleryId = useId();
  const pausedByUser = useRef(new WeakSet<HTMLVideoElement>());
  const manualPlayer = useRef<HTMLVideoElement>(null);
  const [playingUrl, setPlayingUrl] = useState<string>();
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [failedVideos, setFailedVideos] = useState<string[]>([]);
  const visiblePosts = posts.filter((post): post is InstagramPost & { thumbnail: string } =>
    !!post.thumbnail,
  );

  useEffect(() => {
    const list = gallery.current;
    const players = Array.from(list?.querySelectorAll("video") ?? []);
    if (!list || !players.length || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedData = window.matchMedia("(prefers-reduced-data: reduce)");
    const connection = (navigator as Navigator & { connection?: DataConnection }).connection;
    const intersections = new Map<Element, number>();

    function updatePlayback() {
      let next: HTMLVideoElement | undefined;
      const manual = manualPlayer.current;
      const manualSurface = manual?.parentElement;
      if (manual && (!manualSurface || !manual.isConnected || intersections.get(manualSurface) === 0)) {
        manualPlayer.current = null;
      }
      if (!document.hidden && manualPlayer.current && players.includes(manualPlayer.current)) {
        next = manualPlayer.current;
      } else if (!document.hidden && !motion.matches && !reducedData.matches && !connection?.saveData) {
        let highestRatio = .6;
        for (const player of players) {
          const surface = player.parentElement;
          const ratio = surface ? intersections.get(surface) ?? 0 : 0;
          if (ratio > highestRatio && !pausedByUser.current.has(player)) {
            highestRatio = ratio;
            next = player;
          }
        }
      }

      for (const player of players) {
        if (player !== next) player.pause();
      }
      if (next?.paused) void next.play().catch(() => {});
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) intersections.set(entry.target, entry.intersectionRatio);
      updatePlayback();
    }, { threshold: [0, .6, .65, .75, .85, 1] });

    for (const player of players) {
      const surface = player.parentElement;
      if (surface) observer.observe(surface);
    }
    document.addEventListener("visibilitychange", updatePlayback);
    motion.addEventListener("change", updatePlayback);
    reducedData.addEventListener("change", updatePlayback);
    connection?.addEventListener("change", updatePlayback);

    return () => {
      observer.disconnect();
      for (const player of players) player.pause();
      document.removeEventListener("visibilitychange", updatePlayback);
      motion.removeEventListener("change", updatePlayback);
      reducedData.removeEventListener("change", updatePlayback);
      connection?.removeEventListener("change", updatePlayback);
    };
  }, [posts, failedVideos]);

  function reflectPlayback() {
    const player = Array.from(gallery.current?.querySelectorAll("video") ?? [])
      .find((video) => !video.paused && !video.ended && !video.error);
    setPlayingUrl(player?.parentElement?.dataset.previewUrl);
  }

  function togglePreview(surface: HTMLButtonElement) {
    const player = surface.querySelector("video");
    if (!player) return;
    surface.dataset.interacted = "";

    if (!player.paused) {
      pausedByUser.current.add(player);
      manualPlayer.current = null;
      player.pause();
      return;
    }

    pausedByUser.current.delete(player);
    manualPlayer.current = player;
    for (const other of gallery.current?.querySelectorAll("video") ?? []) {
      if (other !== player) other.pause();
    }
    void player.play().catch(() => {
      if (manualPlayer.current === player && player.paused) manualPlayer.current = null;
    });
  }

  if (!visiblePosts.length) return null;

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
          const instagramLabel = `Open the Rotaract SAIT Instagram ${kindLabels[post.kind]}: ${description} (new tab)`;
          // Keep the post and its aspect-ratio box in place if the cover fails.
          const cover = failedImages.includes(thumbnail) ? (
            <span className={styles.mediaUnavailable} aria-hidden="true"><Instagram size={26} strokeWidth={1.55} /></span>
          ) : (
            <Image
              src={thumbnail}
              alt=""
              sizes="(max-width: 40rem) 76vw, (max-width: 64rem) 44vw, (max-width: 84rem) 24vw, 295px"
              fill
              unoptimized={!thumbnail.startsWith("/")}
              onError={() => setFailedImages((items) => [...items, thumbnail])}
            />
          );

          return (
            <li className={styles.card} key={post.url}>
              {video ? (
                <div className={`${styles.media} ${styles.reelMedia}`} data-kind={post.kind}>
                  <button
                    className={styles.preview}
                    type="button"
                    data-preview-url={post.url}
                    aria-label={`${playingUrl === post.url ? "Pause" : "Play"} Reel preview: ${description}`}
                    onClick={(event) => togglePreview(event.currentTarget)}
                  >
                    {cover}
                    <video
                      className={styles.video}
                      src={video}
                      aria-hidden="true"
                      tabIndex={-1}
                      playsInline
                      muted
                      loop
                      preload="none"
                      onPlay={reflectPlayback}
                      onPlaying={(event) => {
                        event.currentTarget.dataset.playing = "";
                        reflectPlayback();
                      }}
                      onPause={reflectPlayback}
                      onEnded={reflectPlayback}
                      onError={() => {
                        reflectPlayback();
                        setFailedVideos((items) => [...items, video]);
                      }}
                    />
                  </button>
                  <a className={styles.reelLink} href={post.url} target="_blank" rel="noopener noreferrer" aria-label={instagramLabel}>
                    <Instagram size={23} strokeWidth={1.65} aria-hidden />
                  </a>
                </div>
              ) : (
                <a className={styles.media} href={post.url} target="_blank" rel="noopener noreferrer" aria-label={instagramLabel} data-kind={post.kind}>
                  {cover}
                  <span className={styles.overlay} aria-hidden="true"><Instagram size={30} strokeWidth={1.65} /></span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <div className={styles.galleryActions} data-has-preview={visiblePosts.some((post) => post.video && !failedVideos.includes(post.video)) || undefined}>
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
      </div>
    </>
  );
}
