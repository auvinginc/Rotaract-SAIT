"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createEntranceObserver } from "../../../components/entrance-observer";

const visibleThreshold = .36;

export function InvitationEntrance({ children }: { children: ReactNode }) {
  const invitation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = invitation.current;
    const heading = root?.querySelector<HTMLElement>("[data-invitation-cue]");
    if (!root || !heading) return;
    const entrances = createEntranceObserver({
      root,
      threshold: visibleThreshold,
      rootMargin: "-64px 0px -12px",
      viewportInset: 76,
      settleOnRootFocus: true,
      setState(_, state) {
        if (state === "pending" || state === "entered") root.dataset.invitationEntrance = state;
        else delete root.dataset.invitationEntrance;
      },
    });
    entrances.watch([heading]);
    return entrances.disconnect;
  }, []);

  return <div ref={invitation} className="shell">{children}</div>;
}
