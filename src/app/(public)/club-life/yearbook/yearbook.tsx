import { yearbookAnchor } from "../../../../data/club-life-yearbook";
import { publicYearbooks } from "./catalog";
import { YearbookEntrance } from "./entrance";
import { YearbookReader } from "./reader";
import styles from "./yearbook.module.css";

export function Yearbook() {
  const { featured, archive } = publicYearbooks();
  if (!featured) return null;

  return (
    <section id={yearbookAnchor} className={styles.section} aria-labelledby="yearbook-title" tabIndex={-1}>
      <YearbookEntrance>
        <header>
          <p className={`eyebrow ${styles.label}`} data-yearbook-entrance="">The Rotaract Yearbook</p>
          <div className={styles.intro} data-yearbook-entrance="">
            <h2 id="yearbook-title">Moments worth <em>keeping.</em></h2>
            <p>Our story is still being written.</p>
          </div>
        </header>
        <YearbookReader featured={featured} archive={archive} />
      </YearbookEntrance>
    </section>
  );
}
