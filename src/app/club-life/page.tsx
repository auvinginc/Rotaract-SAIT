import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import { clubLifeHeroPhotos } from "../../data/club-life";
import { ClubLifeGallery } from "./club-life-gallery";
import styles from "./club-life.module.css";

export const metadata: Metadata = {
  title: "Club Life | Rotaract Club of SAIT",
  description: "See the friendships, shared experiences, and Rotary connections that make up life at the Rotaract Club of SAIT.",
};

export default function ClubLifePage() {
  const photos = clubLifeHeroPhotos.filter(({ visible }) => visible).sort((a, b) => a.order - b.order);

  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.hero} aria-labelledby="club-life-title">
          <div className={`shell ${styles.foreground}`}>
            <p className={`eyebrow ${styles.eyebrow}`}>Life at Rotaract</p>
            <h1 id="club-life-title">
              <span className={styles.titleLead}>More than</span>{" "}
              <em className={styles.titleFinish}>a club.</em>
            </h1>
            <p className={styles.lead}>
              Shared experiences. Meaningful connections. A place to belong.
            </p>
          </div>
          <ClubLifeGallery photos={photos} scrollLink={
            <a href="#club-life-start" className={styles.scrollLink} aria-label="Explore below the Club Life hero">
              <ArrowDown size={22} strokeWidth={1.55} aria-hidden />
            </a>
          } />
      </section>
      <div id="club-life-start" className={styles.creamEdge} tabIndex={-1} />
    </main>
  );
}
