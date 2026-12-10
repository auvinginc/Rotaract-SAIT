import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./admin.module.css";

export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.panel}>
      <header className={styles.panelHeader}><h2>{title}</h2>{action}</header>
      {children}
    </section>
  );
}

export function Stat({ label, value, description, icon: Icon }: { label: string; value: number; description: string; icon: LucideIcon }) {
  return (
    <div className={styles.stat}>
      <dt><span className={styles.glyph}><Icon size={17} strokeWidth={1.75} aria-hidden /></span>{label}</dt>
      <dd className={styles.statValue}>{value}</dd>
      <dd className={styles.statNote}>{description}</dd>
    </div>
  );
}
