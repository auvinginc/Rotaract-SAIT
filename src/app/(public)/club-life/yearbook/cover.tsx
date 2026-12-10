import type { YearbookCover } from "../../../../data/club-life-yearbook";
import { YearbookImage } from "./spread";
import styles from "./yearbook.module.css";

export function CoverFace({ edition, miniature = false }: { edition: YearbookCover; miniature?: boolean }) {
  return (
    <div className={styles.coverFront} data-cover-style={edition.coverStyle} data-miniature={miniature}>
      <div className={styles.coverTop}>
        <p>Rotaract Club of SAIT</p>
        <span>Volume {edition.volume}</span>
      </div>
      <div>
        <p className={styles.coverTitle}><span>{edition.title[0]}</span>{" "}<em>{edition.title[1]}</em></p>
        {edition.subtitle && <p className={styles.coverSubtitle}>{edition.subtitle}</p>}
      </div>
      <YearbookImage photo={edition.cover} className={styles.coverPhoto} sizes={miniature ? "(max-width: 46rem) 32vw, 210px" : "(max-width: 46rem) 76vw, 410px"} />
      <p className={styles.coverYear}>{edition.year}</p>
    </div>
  );
}
