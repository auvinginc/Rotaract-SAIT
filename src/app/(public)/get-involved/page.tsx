import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Linkedin, Mail } from "lucide-react";
import type { Metadata } from "next";
import { PhotoSlot } from "../../../components/photo-slot";
import { clubEmail, contactAnchor, executiveRecruitment, instagramUrl, linkedinUrl } from "../../../data/club";
import { generalMembership, getInvolvedContent, membershipFaq } from "../../../data/get-involved";
import { ClubLibrary } from "./club-library";
import { GetInvolvedEntrance } from "./entrance";
import { MembershipQuestions } from "./faq";
import { MembershipBenefits } from "./membership-benefits";
import styles from "./get-involved.module.css";

export const metadata: Metadata = {
  title: "Get Involved | Rotaract Club of SAIT",
  description: "Find your place at Rotaract SAIT and explore membership and student leadership opportunities.",
};

export default function GetInvolvedPage() {
  const { hero, applications, faq, contact } = getInvolvedContent;
  const emailHref = `mailto:${clubEmail}`;
  const recruitment = executiveRecruitment;
  const recruiting = recruitment.status === "open";
  const questions = membershipFaq.filter(({ status }) =>
    status === "published" || (status === "draft" && process.env.NODE_ENV === "development"),
  );
  const panelSizes = "(max-width: 760px) 94vw, (max-width: 1344px) 45vw, 600px";

  return (
    <main id="main-content" className={styles.page}>
      <GetInvolvedEntrance />
      <section className={styles.hero} aria-labelledby="campaign-title">
        <div className={`shell ${styles.campaign}`}>
          <p className={`eyebrow ${styles.heroEyebrow}`}>{hero.eyebrow}</p>
          <h1 id="campaign-title" className={styles.campaignTitle}>
            <span className={`${styles.campaignLine} ${styles.show}`}><span>{hero.headline[0]}</span></span>
            {" "}
            <span className={`${styles.campaignLine} ${styles.up}`}><span>{hero.headline[1]}</span></span>
            {" "}
            <span className={styles.signature}>
              <em>{hero.accent}</em>
              <svg viewBox="0 0 320 22" preserveAspectRatio="none" aria-hidden="true">
                <path d="M5 17C78 4 205 1 315 10C237 8 139 12 92 19" pathLength="1" />
              </svg>
            </span>
          </h1>
          <div className={styles.heroActions}>
            <p>{hero.supportingText}</p>
            <a href="#opportunities" className={styles.heroLink}>
              {hero.ctaLabel} <ArrowDown size={18} aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <MembershipBenefits />

      <section className={`shell ${styles.applications}`} id="opportunities" aria-labelledby="opportunities-title" tabIndex={-1}>
        <div className={styles.sectionTitle} data-involved-reveal>
          <p className="eyebrow">{applications.eyebrow}</p>
          <h2 id="opportunities-title">{applications.heading} <em>{applications.accent}</em></h2>
        </div>
        <div className={styles.panels} data-recruiting={recruiting}>
          <article className={`${styles.panel} ${styles.membership}`} data-involved-reveal>
            <div className={styles.panelCopy}>
              <p className="eyebrow">{generalMembership.eyebrow}</p>
              <h3>{generalMembership.heading}</h3>
              <p className={styles.description}>{generalMembership.description}</p>
              <ApplicationLink href={generalMembership.applicationUrl}>{generalMembership.applicationLabel}</ApplicationLink>
            </div>
            <PhotoSlot
              variant={styles.photo}
              label={generalMembership.photoLabel}
              image={generalMembership.image && { ...generalMembership.image, sizes: panelSizes }}
            />
          </article>
          {recruiting && (
            <article className={`${styles.panel} ${styles.executive}`} data-involved-reveal>
              <div className={styles.panelCopy}>
                <p className="eyebrow">{applications.executive.eyebrow}</p>
                <h3>{recruitment.heading}</h3>
                <p className={styles.description}>{recruitment.description}</p>
                {recruitment.positions.length > 0 && (
                  <ul className={styles.positions} aria-label="Available roles">
                    {recruitment.positions.map((position) => (
                      <li key={position.id}>
                        <strong>{position.title}</strong> <span>· {position.type === "executive" ? "Executive" : "Coordinator"}</span>
                        {position.description && <p>{position.description}</p>}
                      </li>
                    ))}
                  </ul>
                )}
                {recruitment.deadline && <p className={styles.deadline}>Apply by {recruitment.deadline}</p>}
                <ApplicationLink href={recruitment.applicationUrl} light>{applications.executive.applicationLabel}</ApplicationLink>
              </div>
              <PhotoSlot
                variant={styles.photo}
                label={applications.executive.photoLabel}
                image={recruitment.image && { ...recruitment.image, sizes: panelSizes }}
              />
            </article>
          )}
        </div>
      </section>

      {questions.length > 0 && (
        <section className={styles.faq} aria-labelledby="faq-title">
          <div className="shell">
            <div className={styles.sectionTitle} data-involved-reveal>
              <p className="eyebrow">{faq.eyebrow}</p>
              <h2 id="faq-title">{faq.heading} <em>{faq.accent}</em></h2>
            </div>
            <MembershipQuestions questions={questions} />
          </div>
        </section>
      )}

      <ClubLibrary />

      <section id={contactAnchor} className={`shell ${styles.contact}`} aria-labelledby="contact-title">
        <div className={styles.contactPanel} data-involved-reveal>
          <div className={styles.contactTitle}>
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 id="contact-title">{contact.heading}<br /><em>{contact.accent}</em></h2>
          </div>
          <div className={styles.contactCopy}>
            <p>{contact.description}</p>
            <a className={`button button-light ${styles.contactLink}`} href={emailHref}>
              {contact.ctaLabel} <ArrowRight size={18} aria-hidden />
            </a>
            <ul className={styles.contactSocials} aria-label="More ways to connect">
              <li><a href={emailHref} aria-label="Email Rotaract SAIT"><Mail size={19} aria-hidden /></a></li>
              <li>
                <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Rotaract SAIT on Instagram (opens in a new tab)">
                  <Instagram size={19} aria-hidden />
                </a>
              </li>
              <li>
                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="Rotaract SAIT on LinkedIn (opens in a new tab)">
                  <Linkedin size={19} aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

function ApplicationLink({ href, children, light = false }: { href: string; children: string; light?: boolean }) {
  return (
    <a
      className={`button ${light ? "button-light" : "button-primary"} ${styles.applicationLink}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <ArrowUpRight size={17} aria-hidden />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
