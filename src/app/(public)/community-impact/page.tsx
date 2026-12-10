import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PhotoSlot } from "../../../components/photo-slot";
import { joinUs } from "../../../data/club";
import { getPublishedImpact, impactHeroPhoto } from "../../../data/impact";
import { InitiativeShowcase } from "./initiative-showcase";
import { OrganizationLogo } from "./impact-organization";
import styles from "./impact.module.css";

export const metadata: Metadata = {
  title: "Community Impact | Rotaract Club of SAIT",
  description: "Explore the causes Rotaract Club of SAIT supports and how our members contribute in Calgary and through international Rotary collaboration.",
};

export default function CommunityImpactPage() {
  const { initiatives, organizations } = getPublishedImpact();

  return (
    <main id="main-content" className={styles.impactPage}>
      <header className={styles.hero}>
        <div className={styles.heroVisual}>
          <PhotoSlot
            label={impactHeroPhoto.label}
            variant={styles.heroPhoto}
            image={impactHeroPhoto.image && { ...impactHeroPhoto.image, sizes: "100vw" }}
          />
        </div>
        <div className={`shell ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className="eyebrow">Community impact</p>
            <h1><span>Purpose</span>{" "}<em>in action.</em></h1>
            <p className={styles.heroLead}>Small actions. Meaningful change.</p>
            <a className={styles.heroLink} href="#impact-stories">
              <ArrowDown size={17} aria-hidden /> Explore impact stories
            </a>
          </div>
        </div>
      </header>

      <section className={`shell ${styles.approach}`} aria-labelledby="impact-approach">
        <h2 id="impact-approach">Making a difference, <em>together.</em></h2>
        <div className={styles.approachCopy}>
          <p>We bring students together through meaningful service, working alongside local and international organizations to support communities in Calgary and beyond. Guided by Service Above Self, we believe every contribution is an opportunity to create positive change.</p>
          <p className={styles.motto}>Service Above Self</p>
        </div>
      </section>

      <section className={styles.stories} id="impact-stories" aria-labelledby="impact-stories-title">
        <div className="shell">
          <h2 id="impact-stories-title">Impact <em>stories.</em></h2>
          <p className={styles.storiesDeck}>Different causes. One shared purpose.</p>
          <InitiativeShowcase initiatives={initiatives} organizations={organizations} />
        </div>
      </section>

      <section className={`shell ${styles.organizations}`} aria-labelledby="impact-organizations">
        <div>
          <p className="eyebrow">Community organizations</p>
          <h2 id="impact-organizations">Who we work <em>alongside.</em></h2>
        </div>
        {organizations.length > 0 ? (
          <ul className={styles.organizationList} aria-label="Community organizations">
            {organizations.map((organization) => (
              <li key={organization.id}>
                <div className={styles.organizationIdentity}>
                  <OrganizationLogo organization={organization} decorative />
                  <h3>{organization.name}</h3>
                </div>
                <div className={styles.organizationDetails}>
                  <p className={`eyebrow ${styles.organizationCategory}`}>{organization.relationship}</p>
                  <p>{organization.description}</p>
                  <a href={organization.link.url} className={styles.organizationLink}>
                    {organization.link.label} <ArrowUpRight size={17} aria-hidden />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : <p className={styles.emptyShowcase}>Community organizations will appear here as they are added.</p>}
      </section>

      <section className={styles.join} aria-labelledby="impact-join">
        <div className={`shell ${styles.joinInner}`}>
          <h2 id="impact-join">Be part of <em>the difference.</em></h2>
          <div>
            <p>Join us in creating meaningful change. Discover upcoming volunteering opportunities and find your own way to make a difference.</p>
            <div className={styles.joinActions}>
              <Link href="/events?category=volunteering#event-discovery" className="button button-light">Explore volunteering opportunities <ArrowRight size={17} aria-hidden /></Link>
              <a href={joinUs.href} className="button button-outline">Get involved with the club</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
