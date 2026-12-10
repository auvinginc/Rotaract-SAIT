import { getInvolvedContent, membershipBenefits } from "../../../data/get-involved";
import { MembershipBento } from "./membership-bento";
import styles from "./get-involved.module.css";

export function MembershipBenefits() {
  const copy = getInvolvedContent.benefits;
  const benefits = membershipBenefits.filter(({ visible }) => visible).sort((a, b) => a.order - b.order);
  if (!benefits.length) return null;

  return (
    <section id="membership-benefits" className={`shell ${styles.benefits}`} aria-labelledby="benefits-title">
      <div className={`${styles.sectionTitle} ${styles.benefitsTitle}`} data-involved-reveal>
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="benefits-title">{copy.heading} <em>{copy.accent}</em></h2>
      </div>
      <MembershipBento benefits={benefits} />
    </section>
  );
}
