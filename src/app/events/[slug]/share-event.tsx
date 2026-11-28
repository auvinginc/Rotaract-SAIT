"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import styles from "../events.module.css";

export function ShareEvent({ title }: { title: string }) {
  const [status, setStatus] = useState("");
  const [manualLink, setManualLink] = useState("");

  async function share() {
    const url = new URL(window.location.pathname, window.location.origin).href;
    setStatus("");
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Event link copied.");
    } catch {
      setManualLink(url);
    }
  }

  return (
    <div className={styles.share}>
      <button className="button button-outline" onClick={share} type="button"><Share2 size={16} aria-hidden /> Share event</button>
      <p role="status">{status}</p>
      {manualLink && <label>Event link <input value={manualLink} readOnly onFocus={(event) => event.currentTarget.select()} /></label>}
    </div>
  );
}
