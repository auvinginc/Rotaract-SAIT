"use client";

import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { type YearbookCover, type YearbookEdition, type YearbookMemory } from "../../../../data/club-life-yearbook";
import { YearbookOverlay, type BookOverlay } from "./overlay";
import { BookPage } from "./spread";
import { CoverFace } from "./cover";
import { YearbookArchive } from "./archive";
import { readYearbookEdition } from "./read-edition";
import { useBookSwipe } from "./swipe";
import styles from "./yearbook.module.css";

type Phase = "closed" | "opening" | "open" | "closing";
type Turn = { destination: number; direction: -1 | 1; single: boolean };

const openingTime = 1350;
const turnTime = 660;
const coverWait = 850;
const coverThreshold = .58;
const headerInset = 76;

function mediaQuery(query: string) {
  return {
    subscribe(notify: () => void) {
      const media = matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    snapshot: () => matchMedia(query).matches,
    server: () => false,
  };
}

const motionPreference = mediaQuery("(prefers-reduced-motion: reduce)");
const smallLayout = mediaQuery("(max-width: 46rem)");

export function YearbookReader({ featured, archive }: { featured: YearbookEdition; archive: readonly YearbookCover[] }) {
  const [edition, setEdition] = useState(featured);
  const [switching, setSwitching] = useState(false);
  const [error, setError] = useState("");
  const switchInProgress = useRef(false);
  const reader = useRef<HTMLDivElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const [positions, setPositions] = useState<Record<string, number>>({});
  const [phase, setPhase] = useState<Phase>("closed");
  const [turn, setTurn] = useState<Turn | null>(null);
  const [overlay, setOverlay] = useState<BookOverlay | null>(null);
  const openingUsed = useRef(false);
  const coverSensor = useRef<HTMLDivElement>(null);
  const previousButton = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const reduced = useSyncExternalStore(motionPreference.subscribe, motionPreference.snapshot, motionPreference.server);
  const single = useSyncExternalStore(smallLayout.subscribe, smallLayout.snapshot, smallLayout.server);

  const memories = edition.memories;
  const lastPage = memories.length * 2 - 1;
  const cursor = positions[edition.id] ?? 0;
  const firstPage = single ? cursor : cursor - cursor % 2;
  const isOpen = phase === "open";
  const busy = phase === "opening" || phase === "closing" || turn !== null || switching;
  const hinged = phase === "opening" || isOpen;
  const lastVisiblePage = single ? firstPage : firstPage + 1;

  useEffect(() => {
    const sensor = coverSensor.current;
    if (!sensor || reduced || phase !== "closed" || openingUsed.current ||
      typeof IntersectionObserver === "undefined") return;
    let timer: number | undefined;
    let visible = false;

    function cancel() {
      window.clearTimeout(timer);
      timer = undefined;
    }

    function schedule() {
      cancel();
      if (!visible || document.hidden || openingUsed.current) return;
      timer = window.setTimeout(() => {
        const rect = sensor?.getBoundingClientRect();
        if (!rect?.height || document.hidden || openingUsed.current || motionPreference.snapshot()) return;
        const exposed = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, headerInset);
        if (exposed / rect.height < coverThreshold) return;
        openingUsed.current = true;
        setPhase("opening");
      }, coverWait);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= coverThreshold;
      schedule();
    }, { threshold: coverThreshold, rootMargin: `-${headerInset}px 0px 0px` });
    observer.observe(sensor);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancel();
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [phase, reduced]);

  useEffect(() => {
    if (phase !== "opening" && phase !== "closing") return;
    const timer = window.setTimeout(() => setPhase(phase === "opening" ? "open" : "closed"), reduced ? 0 : openingTime);
    return () => clearTimeout(timer);
  }, [phase, reduced]);

  useEffect(() => {
    if (!turn) return;
    const timer = window.setTimeout(() => {
      setPositions((previous) => ({ ...previous, [edition.id]: turn.destination }));
      setTurn(null);
    }, reduced || single !== turn.single ? 0 : turnTime);
    return () => clearTimeout(timer);
  }, [edition.id, reduced, single, turn]);

  function toggleOpen() {
    if (busy || switchInProgress.current) return;
    openingUsed.current = true;
    if (isOpen) setPhase(reduced ? "closed" : "closing");
    else setPhase(reduced ? "open" : "opening");
  }

  function goToReader() {
    openButton.current?.focus({ preventScroll: true });
    reader.current?.scrollIntoView({ behavior: motionPreference.snapshot() ? "instant" : "smooth", block: "start" });
  }

  async function selectEdition(slug: string) {
    if (busy || switchInProgress.current) return;
    if (slug === edition.slug) {
      goToReader();
      return;
    }
    switchInProgress.current = true;
    openingUsed.current = true;
    setError("");
    setSwitching(true);
    const closing = isOpen && !reduced;
    setPhase(closing ? "closing" : "closed");

    try {
      const [next] = await Promise.all([
        slug === featured.slug ? featured : readYearbookEdition(slug).catch(() => null),
        new Promise<void>((resolve) => window.setTimeout(resolve, (closing ? openingTime : 0) + (reduced ? 0 : 170))),
      ]);
      if (next) {
        setEdition(next);
        goToReader();
      } else {
        setError("This edition could not be loaded. Please try again.");
      }
    } finally {
      switchInProgress.current = false;
      setSwitching(false);
    }
  }

  function goToPage(destination: number) {
    if (!isOpen || busy || destination < 0 || destination > lastPage || destination === firstPage) return;
    if (document.activeElement?.closest("#yearbook-pages")) {
      (destination > firstPage ? nextButton : previousButton).current?.focus({ preventScroll: true });
    }
    if (reduced) setPositions((previous) => ({ ...previous, [edition.id]: destination }));
    else setTurn({ destination, direction: destination > firstPage ? 1 : -1, single });
  }

  function browse(direction: -1 | 1) {
    goToPage(firstPage + direction * (single ? 1 : 2));
  }

  function openAlbum(memory: YearbookMemory, photoId?: string) {
    setOverlay({ type: "album", memory, photoId });
  }

  const swipe = useBookSwipe(browse);
  const currentTurn = turn?.single === single ? turn : null;
  let baseLeft = firstPage;
  let baseRight = firstPage + 1;
  if (currentTurn) {
    if (single || currentTurn.direction < 0) baseLeft = currentTurn.destination;
    if (!single && currentTurn.direction > 0) baseRight = currentTurn.destination + 1;
  }

  function pageContent(page: number, interactive = false) {
    return <BookPage memory={memories[Math.floor(page / 2)]} page={page} onAlbum={interactive ? openAlbum : undefined} />;
  }

  return (
    <>
      <div
        ref={reader}
        className={styles.reader}
        data-phase={phase}
        data-switching={switching}
        aria-busy={switching}
        role="group"
        aria-label={`Read ${edition.title.join(" ")} · ${edition.year}`}
        onKeyDown={(event) => {
          if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey ||
            (event.target instanceof Element && event.target.closest("select,input"))) return;
          if (isOpen && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            event.preventDefault();
            browse(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {edition.slug !== featured.slug && (
          <div className={styles.preferences}>
            <div className={styles.archiveStatus}>
              <span>From the archive</span>
              <button type="button" aria-disabled={busy} className={styles.bookButton} onClick={() => { void selectEdition(featured.slug); }}>
                Return to current edition
              </button>
            </div>
          </div>
        )}
        <div className={styles.stage} data-yearbook-entrance="" {...swipe}>
          <div className={styles.coverSensor} ref={coverSensor} aria-hidden="true" />
          <div id="yearbook-pages" className={styles.book} data-hinged={hinged}>
            <div className={styles.rightPage} inert={!isOpen || busy}>
              {pageContent(single ? baseLeft : baseRight, true)}
            </div>

            {currentTurn && (
              <div className={styles.leaf} data-direction={currentTurn.direction === 1 ? "next" : "previous"} aria-hidden="true" inert>
                <div className={`${styles.leafSide} ${styles.leafFront}`}>
                  {pageContent(firstPage + (single || currentTurn.direction < 0 ? 0 : 1))}
                </div>
                {!single && (
                  <div className={`${styles.leafSide} ${styles.leafBack}`}>
                    {pageContent(currentTurn.destination + (currentTurn.direction > 0 ? 0 : 1))}
                  </div>
                )}
              </div>
            )}

            <div className={styles.cover} data-open={hinged}>
              <div className={styles.outside} aria-hidden="true">
                <CoverFace edition={edition} />
              </div>
              <div className={styles.coverInside} inert={!isOpen || busy || single}>
                {!single && pageContent(baseLeft, true)}
              </div>
            </div>
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.openControls}>
            <button
              ref={openButton}
              type="button"
              className={styles.bookButton}
              aria-expanded={hinged}
              aria-controls="yearbook-pages"
              aria-disabled={busy}
              onClick={toggleOpen}
            >
              <BookOpen size={17} aria-hidden="true" />
              {hinged ? "Close yearbook" : "Open yearbook"}
            </button>
          </div>

          <div className={styles.readControls} inert={!isOpen}>
            <div className={styles.pager}>
              <button ref={previousButton} type="button" aria-label={single ? "Previous page" : "Previous spread"} aria-disabled={busy || firstPage === 0} onClick={() => browse(-1)} className={styles.iconButton}>
                <ChevronLeft size={21} aria-hidden="true" />
              </button>
              <p aria-live="polite">
                <span className="sr-only">{single ? "Page " : "Pages "}</span>
                {firstPage + 1}{!single && `–${lastVisiblePage + 1}`} <span aria-hidden="true">/</span><span className="sr-only"> of </span> {lastPage + 1}
              </p>
              <button ref={nextButton} type="button" aria-label={single ? "Next page" : "Next spread"} aria-disabled={busy || lastVisiblePage >= lastPage} onClick={() => browse(1)} className={styles.iconButton}>
                <ChevronRight size={21} aria-hidden="true" />
              </button>
            </div>
            <button type="button" className={styles.bookButton} aria-disabled={busy} onClick={() => { if (!busy) setOverlay({ type: "index" }); }}>
              Memory index
            </button>
          </div>

        </div>
        {error && <p className={styles.error}>{error}</p>}
      </div>

      {!!archive.length && <YearbookArchive editions={archive} activeSlug={edition.slug} busy={busy} error={error} onExplore={(slug) => { void selectEdition(slug); }} />}
      {overlay && <YearbookOverlay overlay={overlay} memories={memories} current={cursor} onClose={() => setOverlay(null)} onSelect={goToPage} />}
    </>
  );
}
