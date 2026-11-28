import { ArrowDown, ArrowUpRight, Mail, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PhotoSlot } from "../../components/photo-slot";
import { aboutPhotos, executiveTeam, type Executive } from "../../data/about";
import { clubEmail } from "../../data/club";
import styles from "./about.module.css";
import { PurposeLettering } from "./purpose-lettering";
import { StoryInk } from "./story-ink";
import { StoryJourney } from "./story-journey";

export const metadata: Metadata = {
  title: "About | Rotaract Club of SAIT",
  description: "Get to know Rotaract SAIT, a student-led service club in Calgary. Explore our charter story, Rotary connections and 2026–2027 executive team.",
};

const rotaryNetwork = [
  {
    region: "Closer to home",
    connections: [
      { name: "Rotary Club of Calgary North", description: "Our sponsoring Rotary club in Calgary." },
      { name: "Rotary District 5360", description: "The Rotary district Rotaract Club of SAIT belongs to." },
    ],
  },
  {
    region: "Around the world",
    connections: [
      { name: "Global Rotaract community", description: "Rotaract clubs around the world bring people together to serve and grow as leaders." },
      { name: "Rotary International", description: "The worldwide service network that Rotaract is part of." },
    ],
  },
];

function ChapterLabel({ number, underline = false }: { number: string; underline?: boolean }) {
  return (
    <p className={styles.chapterLabel}>
      <span>Chapter</span>{" "}
      <span className={styles.chapterNumber} data-story-reveal>
        {number}
        {underline && <StoryInk variant="chapterInk" />}
      </span>
    </p>
  );
}

function ExecutiveProfile({ person }: { person: Executive }) {
  const { name, position, portrait, biography, program, linkedin } = person;

  return (
    <article className={styles.profile} data-story-reveal>
      <PhotoSlot
        label="Executive portrait"
        variant={styles.portrait}
        image={portrait && {
          ...portrait,
          sizes: "(max-width: 40rem) 43vw, (max-width: 84rem) 29vw, 365px",
        }}
      />
      <div className={styles.profileText}>
        <h3>{name}</h3>
        <p className={styles.role}>{position}</p>
        {(biography || program || linkedin) && (
          <details className={styles.details}>
            <summary>View profile<span className="sr-only"> for {name}</span><Plus size={16} aria-hidden /></summary>
            <div className={styles.profileDetails}>
              {biography && <p>{biography}</p>}
              {program && <p><strong>Program of study</strong><br />{program}</p>}
              {linkedin && <a className="text-link" href={linkedin}>{name} on LinkedIn</a>}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}

export default function AboutPage() {
  const { members, term } = executiveTeam;

  return (
    <main id="main-content" className={styles.aboutPage}>
      <header className={`shell ${styles.hero}`}>
        <p className={`eyebrow ${styles.heroEyebrow}`}>The Rotaract Club of SAIT</p>
        <h1>
          <span className={styles.heroFirstLine}>United by</span>{" "}
          <em className={styles.heroPurpose}>
            <span className="sr-only">purpose.</span>
            <PurposeLettering />
          </em>
        </h1>
        <p className={styles.heroIntro}>Different people. A shared commitment to making a difference.</p>
        <a className={styles.heroLink} href="#club-photo" aria-label="Continue to the club photograph">
          <ArrowDown size={21} strokeWidth={1.55} aria-hidden />
        </a>
      </header>

      <figure className={`shell ${styles.heroMedia}`} id="club-photo">
        <div className={styles.photoReveal}>
          <PhotoSlot label="Club group photograph" variant={styles.groupPhoto} image={aboutPhotos.group && { ...aboutPhotos.group, sizes: "(max-width: 84rem) 94vw, 1248px" }} />
        </div>
        <figcaption>Southern Alberta Institute of Technology · Calgary, Alberta</figcaption>
      </figure>

      <StoryJourney>

        <section className={styles.chapter} id="our-story" aria-labelledby="story-title">
          <ChapterLabel number="01" />
          <h2 id="story-title">Where it all <em>began.</em></h2>
          <div className={styles.charterLayout}>
            <div className={styles.charterCopy}>
              <div className={styles.dateMask} data-story-reveal>
                <time className={styles.charterDate} dateTime="2026-04">April <span>2026</span></time>
              </div>
              <p>That April, Rotaract Club of SAIT received its charter with the Rotary Club of Calgary North as our sponsor. Our April 7 celebration marked the start of a student-led club built around service, leadership and friendship.</p>
            </div>
            <div className={styles.archiveStack} data-story-reveal>
              <StoryInk variant="archiveInk" />
              <figure className={styles.archiveMain}>
                <PhotoSlot label="Charter celebration" variant={styles.charterPhoto} image={aboutPhotos.charter && { ...aboutPhotos.charter, sizes: "(max-width: 48rem) 75vw, 440px" }} />
                <figcaption>
                  <time dateTime="2026-04-07">
                    April 7, 2026
                    <svg className={styles.archiveUnderline} viewBox="0 0 110 9" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 7 Q51 0 108 4" pathLength="1" />
                    </svg>
                  </time>
                  {" · Charter celebration"}
                </figcaption>
              </figure>
              <figure className={styles.archiveInset}>
                <PhotoSlot label="Charter day detail" variant={styles.charterDetail} image={aboutPhotos.charterDetail && { ...aboutPhotos.charterDetail, sizes: "(max-width: 48rem) 36vw, 210px" }} />
              </figure>
            </div>
          </div>
        </section>

        <section className={`${styles.chapter} ${styles.reverseChapter}`} aria-labelledby="values-title">
          <ChapterLabel number="02" underline />
          <div className={styles.purposePanel}>
            <div className={styles.purposeHeading} data-story-reveal>
              <h2 id="values-title">Finding our <em>purpose.</em></h2>
              <p><span>Service</span>{" "}<span>Above</span>{" "}<span>Self</span></p>
            </div>
            <div className={styles.purposeLayout}>
              <div className={styles.purposePhotos} data-story-reveal>
                <StoryInk variant="fellowshipInk" />
                <figure className={styles.purposeMain}>
                  <PhotoSlot label="Volunteering together" variant={styles.servicePhoto} image={aboutPhotos.service && { ...aboutPhotos.service, sizes: "(max-width: 48rem) 78vw, 580px" }} />
                </figure>
                <figure className={styles.purposeInset}>
                  <PhotoSlot label="Club fellowship" variant={styles.fellowshipPhoto} image={aboutPhotos.fellowship && { ...aboutPhotos.fellowship, sizes: "(max-width: 48rem) 35vw, 230px" }} />
                </figure>
              </div>
              <div className={styles.purposeCopy}>
                <p><strong>People</strong> bring this club to life. Students from different programs find common ground by giving their time to the community.</p>
                <p>That shared <strong>purpose</strong> makes room for <strong>progress</strong>. We learn to take initiative, support one another and grow into leaders together.</p>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.chapter} aria-labelledby="network-title">
          <ChapterLabel number="03" />
          <h2 id="network-title">Part of something <em>bigger.</em></h2>
          <div className={styles.networkLead}>
            <p className={styles.chapterIntro}>Our club starts on campus and connects us to people who put service first, here in Calgary and around the world.</p>
            <StoryInk variant="rotaryInk" />
          </div>
          <div className={styles.network} data-story-reveal>
            <div className={styles.networkOrigin}>From<br /><em>SAIT</em></div>
            <div className={styles.networkBranches}>
              {rotaryNetwork.map(({ region, connections }) => (
                <div className={styles.networkBranch} key={region}>
                  <h3>{region}</h3>
                  {connections.map(({ name, description }) => (
                    <details className={styles.networkDetails} name="about-rotary-network" key={name}>
                      <summary>{name}<Plus size={16} aria-hidden /></summary>
                      <p>{description}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.chapter} ${styles.reverseChapter}`} id="our-team" aria-labelledby="team-title">
          <ChapterLabel number="04" underline />
          <header className={styles.teamIntro}>
            <h2 id="team-title">The people <em>behind it all.</em></h2>
            <p className={styles.chapterIntro}>Meet the {term} executive team, the students helping shape the club’s projects, events and community work.</p>
          </header>
          <div className={styles.teamGrid}>
            {members.map((person) => <ExecutiveProfile key={person.name} person={person} />)}
          </div>
        </section>

        <section className={`${styles.chapter} ${styles.finalChapter}`} aria-labelledby="about-join-title">
          <ChapterLabel number="05" />
          <div className={styles.closing} data-story-reveal>
            <p className={styles.closingNote}>Our next chapter</p>
            <h2 id="about-join-title">We’re just getting <em>started.</em></h2>
            <p>The club’s story is still being written. If you’re looking to volunteer, try something new or meet more people at SAIT, you can be part of what comes next.</p>
            <div className={styles.closingActions}>
              <Link className="button button-light" href="/#get-involved">Get Involved <ArrowUpRight size={17} aria-hidden /></Link>
              <a className={styles.contact} href={`mailto:${clubEmail}`}><Mail size={18} aria-hidden /> Contact Us</a>
            </div>
          </div>
          <StoryInk variant="closingInk" />
        </section>
      </StoryJourney>
    </main>
  );
}
