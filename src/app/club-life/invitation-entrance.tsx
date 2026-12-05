"use client";

import { useEffect, useRef, type ReactNode } from "react";

const visibleThreshold = .36;

export function InvitationEntrance({ children }: { children: ReactNode }) {
  const invitation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = invitation.current;
    const heading = root?.querySelector("[data-invitation-cue]");
    if (!root || !heading || typeof IntersectionObserver === "undefined") return;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    // Keep content already visible at hydration in place.
    if (motion.matches || heading.getBoundingClientRect().top < innerHeight) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < visibleThreshold) return;
      observer.disconnect();
      root.dataset.invitationEntrance = "entered";
    }, { threshold: visibleThreshold, rootMargin: "-64px 0px -12px" });

    function settle() {
      observer.disconnect();
      if (root) delete root.dataset.invitationEntrance;
    }

    function onMotionChange() {
      if (motion.matches) settle();
    }

    root.dataset.invitationEntrance = "pending";
    observer.observe(heading);
    root.addEventListener("focusin", settle);
    motion.addEventListener("change", onMotionChange);

    return () => {
      settle();
      root.removeEventListener("focusin", settle);
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <div ref={invitation} className="shell">{children}</div>;
}
