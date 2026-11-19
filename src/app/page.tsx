import { CalendarDays, Instagram, Linkedin, Mail, MapPin, Sparkles } from "lucide-react";
import { ClubLogo } from "../components/club-logo";
import { HeroPhotoCarousel } from "../components/hero-photo-carousel";
import { InstagramSection } from "../components/instagram-section";
import { PhotoSlot } from "../components/photo-slot";
import { RevealEffects } from "../components/reveal-effects";
import { SiteHeader } from "../components/site-header";
import { activities, clubLifePhotos, events, featuredImpactProject, instagramUrl, navigation, rubricUrl } from "../data/club";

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
            <HeroPhotoCarousel />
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
          <div className="shell impact-inner">
            <div className="preview-intro">
              <div>
                <p className="eyebrow">Community impact</p>
                <h2 id="impact-title">Small actions. <em>Meaningful impact.</em></h2>
              </div>
              <div className="preview-summary">
                <p>We give back to Calgary through hands-on volunteering. Here’s a look at one of our shifts.</p>
                <a className="button button-outline impact-link" href={`#${featuredImpactProject.id}`}>Explore Our Impact</a>
              </div>
            </div>
            <article className="impact-feature" aria-labelledby={featuredImpactProject.id}>
              <PhotoSlot
                label={featuredImpactProject.photoLabel}
                variant="impact-photo"
                image={featuredImpactProject.image && {
                  ...featuredImpactProject.image,
                  sizes: "(max-width: 752px) 92vw, (max-width: 1344px) 82vw, 1090px",
                }}
              />
              <div className="impact-story">
                <h3 id={featuredImpactProject.id} tabIndex={-1}>{featuredImpactProject.title}</h3>
                <p>{featuredImpactProject.description}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="shell life-section" id="life" aria-labelledby="life-title">
          <div className="preview-intro">
            <div>
              <p className="eyebrow">Life at Rotaract</p>
              <h2 id="life-title">Good things happen <em>together.</em></h2>
            </div>
            <div className="preview-summary">
              <p>Meet students from across campus, build friendships at club socials, and practise leadership by working together on projects.</p>
              <a className="button button-outline life-link" href={instagramUrl}>
                <Instagram size={17} aria-hidden /> Discover Club Life <span className="sr-only">on Instagram</span>
              </a>
            </div>
          </div>
          <div className="life-gallery">
            {clubLifePhotos.map(({ label, tone, image }, index) => (
              <PhotoSlot
                key={label}
                label={label}
                variant={`life-photo${index === 0 ? "" : " life-photo-secondary"}${tone ? ` ${tone}` : ""}`}
                image={image && {
                  ...image,
                  sizes: index === 0 ? "(max-width: 752px) 92vw, (max-width: 1344px) 56vw, 750px" : "(max-width: 1344px) 38vw, 495px",
                }}
              />
            ))}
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

        <InstagramSection />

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
