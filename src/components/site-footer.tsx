import { Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { clubEmail, contactHref, homeHref, instagramUrl, joinUs, linkedinUrl, navigation } from "../data/club";
import { visibleClubResources } from "../data/club-resources";
import { ClubLogo } from "./club-logo";
import { HomeLink } from "./home-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <HomeLink className="logo-link"><ClubLogo /></HomeLink>
            <p>Southern Alberta Institute of Technology<br /> Calgary, Alberta</p>
          </div>
          <div>
            <h2>Explore</h2>
            <nav aria-label="Footer navigation" className="footer-nav">
              {navigation.map(({ label, href }) => href === homeHref
                ? <HomeLink key={href}>{label}</HomeLink>
                : <Link href={href} key={href}>{label}</Link>)}
              {visibleClubResources().length > 0 && <Link href="/get-involved#resources">Resources</Link>}
              <a href={joinUs.href}>{joinUs.label}</a>
              <Link href={contactHref}>Contact</Link>
            </nav>
          </div>
          <div className="footer-social">
            <h2>Connect</h2>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={17} aria-hidden /> Instagram</a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer"><Linkedin size={17} aria-hidden /> LinkedIn</a>
            <a href={`mailto:${clubEmail}`}><Mail size={17} aria-hidden /> {clubEmail}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-meta">
            <p>© {new Date().getFullYear()} Rotaract Club of SAIT</p>
            <p>Designed and developed by <a href="https://www.auving.com/" target="_blank" rel="noopener noreferrer">Auving</a></p>
          </div>
          <HomeLink backToTop>Back to top</HomeLink>
        </div>
      </div>
    </footer>
  );
}
