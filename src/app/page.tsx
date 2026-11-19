import { CalendarDays, Instagram, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { ClubLogo } from "../components/club-logo";
import { PhotoSlot } from "../components/photo-slot";
import { RevealEffects } from "../components/reveal-effects";
import { SiteHeader } from "../components/site-header";
import { activities, events, impactProjects, instagramUrl, navigation, rubricUrl } from "../data/club";

export default function HomePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero shell" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> Student-led service in Calgary</p>
            <h1 id="hero-title">
              <span className="hero-title-line">Connect.</span>{" "}
              <span className="hero-title-line">Serve. <em>Grow.</em></span>
            </h1>
            <p className="hero-lead">More than a club. A community making an impact.</p>
            <p className="hero-description">Connect with people, develop leadership skills, and make a meaningful difference through service and community involvement at SAIT.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#get-involved">Get Involved</a>
              <a className="button button-outline" href="#about">Explore Our Club</a>
            </div>
          </div>
          <figure className="hero-figure">
            <PhotoSlot label="Life at Rotaract" variant="hero-photo" />
            <figcaption><MapPin size={15} aria-hidden /> SAIT · Calgary, Alberta</figcaption>
          </figure>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="shell about-grid" data-reveal>
            <div>
              <p className="eyebrow">Who we are</p>
              <h2 id="about-title">A community built around <em>making a difference.</em></h2>
            </div>
            <div className="about-copy">
              <p>At Rotaract SAIT, we bring students together through community service, leadership opportunities, and fellowship. We give back to Calgary, build lasting connections, and learn by working together.</p>
              <div className="principle"><Sparkles size={20} aria-hidden /> <strong>Service Above Self.</strong></div>
              <div id="our-team" className="team">
                <h3>Our Team</h3>
                <p>Students at SAIT lead the club and organize its activities. Executive team profiles are coming soon.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="shell section activities-section" aria-labelledby="activities-title">
          <div className="section-intro" data-reveal>
            <p className="eyebrow">What we do</p>
            <h2 id="activities-title">Find your way <em>to get involved.</em></h2>
          </div>
          <div className="activities-grid" data-reveal>
            {activities.map(({ title, description, photoLabel, image, icon: Icon }, index) => (
              <article className="activity" key={title}>
                <PhotoSlot
                  label={photoLabel}
                  variant={`activity-photo tone-${index}`}
                  image={image && { ...image, sizes: "(max-width: 752px) 90vw, 380px" }}
                />
                <div className="activity-copy">
                  <Icon size={22} strokeWidth={1.65} aria-hidden />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="impact-section" id="impact" aria-labelledby="impact-title">
          <div className="shell section impact-inner">
            <div className="impact-intro" data-reveal>
              <p className="eyebrow">Community impact</p>
              <h2 id="impact-title">Small actions.<br /><em>Meaningful impact.</em></h2>
            </div>
            <div className="impact-projects">
              {impactProjects.map((project) => (
                <article className="project" key={project.title} data-reveal>
                  <PhotoSlot
                    label={project.photoLabel}
                    variant="impact-photo"
                    image={project.image && { ...project.image, sizes: "(max-width: 830px) 95vw, (max-width: 1344px) 82vw, 1070px" }}
                  />
                  <div className="project-copy">
                    <p className="eyebrow">Volunteer project</p>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="shell section life-section" id="life" aria-labelledby="life-title">
          <div className="life-intro" data-reveal>
            <div>
              <p className="eyebrow">Life at Rotaract</p>
              <h2 id="life-title">Good things happen <em>together.</em></h2>
            </div>
            <div className="life-copy">
              <p>From campus events and club socials to team volunteer shifts, there are plenty of ways to meet students and spend time together.</p>
              <a className="text-link" href={instagramUrl}><Instagram size={19} aria-hidden /> Follow @rotaractsait</a>
            </div>
          </div>
          <div className="life-gallery">
            <div className="life-feature" data-reveal>
              <PhotoSlot label="Campus gatherings" variant="life-photo tone-1" />
            </div>
            <div className="life-side" data-reveal>
              <PhotoSlot label="Club socials" variant="life-photo" />
              <PhotoSlot label="Team activities" variant="life-photo tone-2" />
            </div>
          </div>
        </section>

        <section className="events-section" id="events" aria-labelledby="events-title">
          <div className="shell section">
            <div className="events-heading" data-reveal>
              <div>
                <p className="eyebrow">Opportunities & events</p>
                <h2 id="events-title">What’s <em>coming up.</em></h2>
                {events.every((event) => event.sample) && (
                  <p>Dates for upcoming activities are still to be announced. Here’s a preview of the kinds of events you can look for.</p>
                )}
              </div>
              <a className="button button-outline" href={rubricUrl}>View All Events</a>
            </div>
            <div className="event-list">
              {events.map((event) => (
                <article className="event" key={event.title}>
                  {event.image ? (
                    <PhotoSlot label={event.title} variant="event-photo" image={{ ...event.image, sizes: "88px" }} />
                  ) : (
                    <div className="event-icon"><CalendarDays size={23} strokeWidth={1.55} aria-hidden /></div>
                  )}
                  <div>
                    <p className="eyebrow">{event.category}{event.sample && <span className="event-sample"> · Sample event</span>}</p>
                    <h3>{event.title}</h3>
                  </div>
                  <div className="event-meta">
                    <p>{event.dateTime}</p>
                    <p>{event.location}</p>
                  </div>
                  {event.href && <a className="text-link" href={event.href}>Event details</a>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="join-section" id="get-involved" aria-labelledby="join-title">
          <div className="shell join-inner">
            <div>
              <p className="eyebrow">Get involved</p>
              <h2 id="join-title">Your next opportunity<br /> <em>starts here.</em></h2>
            </div>
            <div className="join-copy">
              <p>Whether you want to give back, meet new people, or build your leadership skills, there’s a place for you at Rotaract SAIT.</p>
              <a className="button button-light" href={rubricUrl}>Join Us <span className="sr-only">on SAITSA Rubric</span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#home" className="logo-link"><ClubLogo /></a>
              <p>Southern Alberta Institute of Technology<br /> Calgary, Alberta</p>
            </div>
            <div>
              <h2>Explore</h2>
              <nav aria-label="Footer navigation" className="footer-nav">
                {navigation.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
              </nav>
            </div>
            <div className="footer-social">
              <h2>Connect</h2>
              <a href={instagramUrl}><Instagram size={17} aria-hidden /> Instagram</a>
              <p><Linkedin size={17} aria-hidden /> LinkedIn coming soon</p>
              <p><Mail size={17} aria-hidden /> Club email coming soon</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Rotaract Club of SAIT</p>
            <a href="#home">Back to top</a>
          </div>
        </div>
      </footer>
      <RevealEffects />
    </>
  );
}
