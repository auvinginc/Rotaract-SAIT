import { ArrowUpRight } from "lucide-react";
import { PhotoSlot } from "../../../components/photo-slot";
import { clubLifeFellowship, clubLifeFellowshipPhotos } from "../../../data/club-life";
import { yearbookAnchor } from "../../../data/club-life-yearbook";
import { FellowshipEntrance } from "./fellowship-entrance";
import styles from "./fellowship.module.css";

export function Fellowship() {
  const { eyebrow, heading, paragraphs, yearbookLabel } = clubLifeFellowship;

  return (
    <section id="club-life-start" className={styles.section} aria-labelledby="fellowship-title" tabIndex={-1}>
      <FellowshipEntrance>
        <header>
          <p className={`eyebrow ${styles.label}`} data-fellowship-enter="label">{eyebrow}</p>
          <div className={styles.intro}>
            <h2 id="fellowship-title" className={styles.title} data-fellowship-enter="title">
              <span>{heading[0]}</span>{" "}<em>{heading[1]}</em>
            </h2>
            <div className={styles.copy} data-fellowship-enter="copy">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </header>

        <div className={styles.photos}>
          {clubLifeFellowshipPhotos.map(({ photo, placement, caption }, index) => (
            <figure key={photo.id} className={`${styles.plate} ${styles[placement]}`} data-fellowship-enter={placement}>
              <PhotoSlot label={caption} variant={`${styles.photo} ${placement === "dinner" ? "tone-1" : ""}`} />
              <figcaption>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className={styles.yearbook} data-fellowship-enter="yearbook">
          <a href={`#${yearbookAnchor}`}>
            {yearbookLabel}
            <ArrowUpRight size={16} strokeWidth={1.55} aria-hidden="true" />
          </a>
        </p>
      </FellowshipEntrance>
    </section>
  );
}
