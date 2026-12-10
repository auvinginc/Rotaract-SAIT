import { ArrowRight } from "lucide-react";
import { joinUs } from "../../../data/club";
import { clubLifeClosing } from "../../../data/club-life";
import { InvitationEntrance } from "./invitation-entrance";
import styles from "./membership-invitation.module.css";

export function MembershipInvitation() {
  const { heading, supporting, ctaLabel } = clubLifeClosing;

  return (
    <section id="find-your-people" className={styles.section} aria-labelledby="membership-invitation-title">
      <InvitationEntrance>
        <div className={styles.composition}>
          <h2 className={styles.title} id="membership-invitation-title" data-invitation-cue>
            <span>{heading[0]}</span>{" "}<em>{heading[1]}</em>
          </h2>
          <p className={styles.supporting}>
            {supporting[0]}<br />{supporting[1]}
          </p>
          <div className={styles.action}>
            <a href={joinUs.href} className="button button-primary">
              {ctaLabel}
              <ArrowRight size={17} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>
        </div>
      </InvitationEntrance>
    </section>
  );
}
