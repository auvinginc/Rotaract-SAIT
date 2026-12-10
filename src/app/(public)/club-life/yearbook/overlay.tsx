"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { orderYearbookItems, type YearbookMemory } from "../../../../data/club-life-yearbook";
import { YearbookImage } from "./spread";
import { useBookSwipe } from "./swipe";
import styles from "./yearbook.module.css";

export type BookOverlay = { type: "index" } | { type: "album"; memory: YearbookMemory; photoId?: string };

export function YearbookOverlay({ overlay, memories, current, onClose, onSelect }: {
  overlay: BookOverlay;
  memories: readonly YearbookMemory[];
  current: number;
  onClose: () => void;
  onSelect: (page: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = overlay.type === "album" ? orderYearbookItems(overlay.memory.photos) : [];
  const photoId = overlay.type === "album" ? overlay.photoId : undefined;
  const [selected, setSelected] = useState(() => Math.max(0, photos.findIndex((photo) => photo.id === photoId)));
  const photo = photos[selected];

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => { if (element?.open) element.close(); };
  }, []);

  function turn(direction: -1 | 1) {
    setSelected((index) => Math.min(photos.length - 1, Math.max(0, index + direction)));
  }

  const swipe = useBookSwipe(turn);
  const isAlbum = overlay.type === "album";

  return (
    <dialog
      ref={dialog}
      className={`${styles.dialog} ${isAlbum ? styles.album : ""}`}
      aria-labelledby="yearbook-overlay-title"
      onClose={(event) => { if (!event.currentTarget.open) onClose(); }}
      onKeyDown={(event) => {
        if (!isAlbum || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        turn(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <header className={styles.dialogHead}>
        <h3 id="yearbook-overlay-title">{isAlbum ? overlay.memory.title : "Memory index"}</h3>
        <button aria-label={isAlbum ? "Close album" : "Close memory index"} type="button" onClick={() => dialog.current?.close()} className={styles.iconButton}>
          <X size={21} aria-hidden="true" />
        </button>
      </header>
      {isAlbum && photo ? (
        <>
          <figure className={styles.albumFigure} {...swipe}>
            <YearbookImage photo={photo} sizes="(max-width: 48rem) 86vw, 760px" />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
          <div className={styles.albumNav}>
            <button type="button" aria-label="Previous photograph" aria-disabled={selected === 0} onClick={() => turn(-1)} className={styles.iconButton}>
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <p aria-live="polite">{selected + 1} / {photos.length} <span className="sr-only">{photo.image?.alt ?? photo.label}</span></p>
            <button type="button" aria-label="Next photograph" aria-disabled={selected === photos.length - 1} onClick={() => turn(1)} className={styles.iconButton}>
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </div>
        </>
      ) : (
        <ol className={styles.index}>
          {memories.map((memory, index) => (
            <li key={memory.id}>
              <button type="button" aria-current={Math.floor(current / 2) === index ? "true" : undefined} onClick={() => {
                dialog.current?.close();
                onSelect(index * 2);
              }}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {memory.title}
                <span>p. {index * 2 + 1}</span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </dialog>
  );
}
