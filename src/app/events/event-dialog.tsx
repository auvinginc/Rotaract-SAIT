"use client";

import { X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { getEventOrigin } from "./event-open-link";
import styles from "./events.module.css";

const expandEase = "cubic-bezier(.22,.76,.19,1)";
const openDuration = 470;
const closeDuration = 250;

function isInView(rect: DOMRect) {
  return rect.width > 0 && rect.height > 0 && rect.top >= 0 && rect.bottom <= innerHeight;
}

function expandPhoto(dialog: HTMLDialogElement, source: HTMLImageElement, target: HTMLImageElement) {
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (!source.complete || !source.naturalWidth || !target.complete || !target.naturalWidth ||
    !isInView(from) || !isInView(to)) return [];

  const copy = new Image();
  copy.src = source.currentSrc;
  copy.alt = "";
  copy.setAttribute("aria-hidden", "true");
  copy.className = styles.sharedEventElement;
  Object.assign(copy.style, {
    top: `${to.top}px`, left: `${to.left}px`, width: `${to.width}px`, height: `${to.height}px`,
    objectFit: getComputedStyle(target).objectFit,
    borderRadius: target.parentElement ? getComputedStyle(target.parentElement).borderRadius : "",
  });
  dialog.appendChild(copy);

  const snapshot = copy.animate([
    { opacity: 1, transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` },
    { opacity: 1, offset: .72 },
    { opacity: 0, transform: "none" },
  ], { duration: openDuration, easing: expandEase, fill: "both" });
  const original = target.animate([
    { opacity: 0 },
    { opacity: 0, offset: .72 },
    { opacity: 1 },
  ], { duration: openDuration, easing: expandEase, fill: "backwards" });
  void snapshot.finished.then(() => copy.remove(), () => copy.remove());
  return [snapshot, original];
}

function openTransition(frame: HTMLDialogElement, panel: HTMLDivElement, shade: HTMLDivElement, origin?: HTMLAnchorElement) {
  if (!panel.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return [];

  const group = origin?.closest("[data-event-origin]");
  const originTitle = group?.querySelector<HTMLElement>("[data-event-origin-title]");
  const originPhoto = group?.querySelector<HTMLImageElement>(".photo-slot img");
  const detailPhoto = panel.querySelector<HTMLImageElement>("[data-detail-photo] img");
  const bounds = panel.getBoundingClientRect();
  const launch = (originTitle ?? origin)?.getBoundingClientRect();
  const x = launch ? Math.max(-36, Math.min(36, (launch.left + launch.width / 2 - bounds.left - bounds.width / 2) * .18)) : 0;
  const y = launch ? Math.max(-28, Math.min(28, (launch.top + launch.height / 2 - bounds.top - bounds.height / 2) * .16)) : 16;
  const photoMotion = originPhoto && detailPhoto ? expandPhoto(frame, originPhoto, detailPhoto) : [];

  const panelMotion = panel.animate([
    { opacity: .66, transform: `translate(${x}px, ${y}px) scale(.95)` },
    { opacity: 1, transform: "none" },
  ], { duration: openDuration, easing: expandEase });
  const shadeMotion = shade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, easing: "ease-out" });
  return [panelMotion, shadeMotion, ...photoMotion];
}

export function EventDialog({ slug, children }: { slug: string; children: ReactNode }) {
  const pathname = usePathname();
  return pathname === `/events/${encodeURIComponent(slug)}`
    ? <OpenEventDialog slug={slug}>{children}</OpenEventDialog>
    : null;
}

function OpenEventDialog({ slug, children }: { slug: string; children: ReactNode }) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLAnchorElement | undefined>(undefined);
  const motion = useRef<Animation[]>([]);
  const closing = useRef(false);
  const pointerOutside = useRef(false);

  async function close() {
    const frame = dialog.current;
    const surface = panel.current;
    const backdrop = shade.current;
    if (closing.current || !frame?.open || !surface || !backdrop) return;

    closing.current = true;
    // Capture the current frame so dismissal can interrupt the entrance without a jump.
    const panelStyle = getComputedStyle(surface);
    const current = { opacity: panelStyle.opacity, transform: panelStyle.transform };
    const shadeOpacity = getComputedStyle(backdrop).opacity;
    for (const animation of motion.current) animation.cancel();

    if (surface.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timing = { duration: closeDuration, easing: "cubic-bezier(.28,.52,.36,1)", fill: "forwards" } as const;
      motion.current = [
        surface.animate([current, { opacity: 0, transform: "scale(.97)" }], timing),
        backdrop.animate([{ opacity: shadeOpacity }, { opacity: 0 }], timing),
      ];
      await Promise.allSettled(motion.current.map((animation) => animation.finished));
    }

    if (dialog.current !== frame || !frame.open) return;
    frame.close();
    router.back();
  }

  useLayoutEffect(() => {
    const frame = dialog.current;
    if (!frame) return;
    closing.current = false;
    opener.current = getEventOrigin(slug);
    const { style } = document.documentElement;
    const overflow = style.overflow;
    const gutter = style.scrollbarGutter;
    if (innerWidth > document.documentElement.clientWidth) style.scrollbarGutter = "stable";
    style.overflow = "hidden";
    frame.showModal();
    closeButton.current?.focus({ preventScroll: true });
    const surface = panel.current;
    const backdrop = shade.current;
    if (surface && backdrop) motion.current = openTransition(frame, surface, backdrop, opener.current);
    return () => {
      const origin = opener.current;
      for (const animation of motion.current) animation.cancel();
      frame.close();
      style.overflow = overflow;
      style.scrollbarGutter = gutter;
      // The router can apply its own focus reset after this cleanup.
      requestAnimationFrame(() => {
        if (location.pathname !== "/events" || document.querySelector("dialog[open]")) return;
        if (origin?.isConnected) origin.focus({ preventScroll: true });
      });
    };
  }, [slug]);

  return (
    <dialog
      ref={dialog}
      className={`${styles.eventDialog} ${styles.eventsPage}`}
      aria-labelledby="expanded-event-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onPointerDown={(event) => { pointerOutside.current = event.target === event.currentTarget; }}
      onClick={(event) => { if (pointerOutside.current && event.target === event.currentTarget) close(); }}
    >
      <div className={styles.dialogShade} ref={shade} aria-hidden="true" />
      <div className={styles.dialogPanel} ref={panel}>
        <div className={styles.dialogTools}>
          <button ref={closeButton} className={styles.dialogClose} type="button" onClick={close} aria-label="Close event details"><X size={22} aria-hidden /></button>
        </div>
        <div className={`${styles.detail} ${styles.dialogContent}`}>{children}</div>
      </div>
    </dialog>
  );
}
