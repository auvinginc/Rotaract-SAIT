import { ArrowDown } from "lucide-react";
import type { Metadata } from "next";
import { clubLifeHeroPhotos } from "../../../data/club-life";
import { ClubLifePhotoField } from "./club-life-photo-field";
import { Fellowship } from "./fellowship";
import { Growth } from "./growth";
import { MembershipInvitation } from "./membership-invitation";
import { Yearbook } from "./yearbook/yearbook";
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
        <ClubLifePhotoField photos={photos} />
        <div className={`shell ${styles.foreground}`}>
          <p className={`eyebrow ${styles.eyebrow}`}>Life at Rotaract</p>
          <h1 id="club-life-title">
            <span className={styles.titleLead}>More than</span>{" "}
            <em className={styles.titleFinish}>a club.</em>
          </h1>
          <p className={styles.lead}>
            Shared experiences. Meaningful connections.<br />A place to belong.
          </p>
        </div>
        <a href="#club-life-start" className={styles.scrollLink} aria-label="Explore below the Club Life hero">
          <ArrowDown size={21} strokeWidth={1.55} aria-hidden />
        </a>
      </section>
      <Fellowship />
      <Growth />
      <Yearbook />
      <MembershipInvitation />
    </main>
  );
}
