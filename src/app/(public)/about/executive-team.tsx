"use client";

import { ArrowUpRight, Linkedin, X } from "lucide-react";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { PhotoSlot } from "../../../components/photo-slot";
import type { Executive } from "../../../data/about";
import styles from "./about.module.css";
import { animateExecutiveProfile, canAnimateProfile } from "./executive-profile-motion";

function Portrait({ person, expanded = false }: { person: Executive; expanded?: boolean }) {
  const { portrait } = person;
  return (
    <div
      data-profile-part="portrait"
      className={expanded ? styles.expandedPortrait : undefined}
      style={{ "--executive-photo-position": portrait?.position || "center" } as CSSProperties}
    >
      <PhotoSlot
        label="Executive portrait"
        variant={styles.portrait}
        image={portrait && {
          ...portrait,
          sizes: expanded ? "(max-width: 40rem) 224px, 320px" : "(max-width: 40rem) 43vw, (max-width: 84rem) 29vw, 365px",
        }}
      />
    </div>
  );
}

export function ExecutiveTeam({ members }: { members: Executive[] }) {
  const [person, setPerson] = useState<Executive | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const motion = useRef<ReturnType<typeof animateExecutiveProfile> | null>(null);
  const closing = useRef(false);
  const pointerOutside = useRef(false);

  useLayoutEffect(() => {
    const frame = dialog.current;
    const surface = panel.current;
    const backdrop = shade.current;
    const source = opener.current?.closest("article");
    if (!person || !frame || !surface || !backdrop || !source) return;

    closing.current = false;
    pointerOutside.current = false;
    const { style, clientWidth } = document.documentElement;
    const { overflow, scrollbarGutter } = style;
    if (innerWidth > clientWidth) style.scrollbarGutter = "stable";
    style.overflow = "hidden";
    frame.showModal();
    if (stage.current) stage.current.scrollTop = 0;
    closeButton.current?.focus({ preventScroll: true });

    if (canAnimateProfile(surface)) {
      motion.current = animateExecutiveProfile(frame, surface, backdrop, source, styles.profileTypeCopy);
    }

    return () => {
      motion.current?.dispose();
      motion.current = null;
      frame.close();
      style.overflow = overflow;
      style.scrollbarGutter = scrollbarGutter;
    };
  }, [person]);

  async function dismiss() {
    const frame = dialog.current;
    const surface = panel.current;
    const trigger = opener.current;
    if (closing.current || !frame?.open || !surface) return;

    closing.current = true;
    if (canAnimateProfile(surface)) await motion.current?.reverse();

    if (dialog.current !== frame || !frame.open) return;
    // The opener becomes visible again in the same render that closes the dialog.
    setPerson(null);
    requestAnimationFrame(() => {
      if (trigger?.isConnected && !frame.open) trigger.focus({ preventScroll: true });
    });
  }

  const program = person?.program?.trim();
  const biography = person?.biography?.trim();
  const linkedin = person?.linkedin?.trim();

  return (
    <>
      <div className={styles.teamGrid}>
        {members.map((member) => (
          <article
            key={member.id}
            className={styles.profile}
            data-story-reveal
            data-profile-part="surface"
            data-expanded={person?.id === member.id}
          >
            <Portrait person={member} />
            <div className={styles.profileText}>
              <h3 data-profile-part="name">{member.name}</h3>
              <p className={styles.role} data-profile-part="role">{member.position}</p>
            </div>
            <button
              type="button"
              className={styles.profileTrigger}
              aria-label={`View profile for ${member.name}, ${member.position}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                opener.current = event.currentTarget;
                opener.current.focus({ preventScroll: true });
                setPerson(member);
              }}
            />
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={styles.profileDialog}
        aria-labelledby="expanded-executive-name"
        onCancel={(event) => { event.preventDefault(); void dismiss(); }}
      >
        <div ref={shade} className={styles.profileShade} aria-hidden="true" />
        <div
          ref={stage}
          className={styles.profileStage}
          onPointerDown={(event) => { pointerOutside.current = event.target === event.currentTarget; }}
          onClick={(event) => { if (pointerOutside.current && event.target === event.currentTarget) void dismiss(); }}
        >
          {person && (
            <div ref={panel} className={styles.profilePanel}>
              <div className={styles.profileSurface} data-profile-part="surface" aria-hidden="true" />
              <div className={styles.profileTools} data-profile-tools>
                <button ref={closeButton} type="button" className={styles.profileClose} aria-label="Close executive profile" onClick={dismiss}>
                  <X size={21} aria-hidden />
                </button>
              </div>
              <Portrait person={person} expanded />
              <div className={styles.expandedProfileText}>
                <p className={styles.profileEyebrow} data-profile-extra>The people behind it all</p>
                <h2 id="expanded-executive-name" className={styles.expandedName} data-profile-part="name">{person.name}</h2>
                <p className={`${styles.role} ${styles.expandedRole}`} data-profile-part="role">{person.position}</p>
                {program && <p className={styles.profileProgram} data-profile-extra>{program}</p>}
                {(biography || linkedin) && (
                  <div className={styles.profileExtras} data-profile-extra>
                    {biography && <p className={styles.profileBiography}>{biography}</p>}
                    {linkedin && (
                      <a className={styles.profileLinkedIn} href={linkedin} target="_blank" rel="noopener noreferrer">
                        <span className={styles.profileLinkedInMark}><Linkedin size={12} strokeWidth={2.5} aria-hidden /></span>
                        <span>Connect on LinkedIn</span>
                        <ArrowUpRight size={14} aria-hidden />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
