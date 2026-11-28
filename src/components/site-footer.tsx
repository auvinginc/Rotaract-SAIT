import { Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { clubEmail, instagramUrl, joinUs, navigation } from "../data/club";
import { ClubLogo } from "./club-logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/#home" className="logo-link"><ClubLogo /></Link>
            <p>Southern Alberta Institute of Technology<br /> Calgary, Alberta</p>
          </div>
          <div>
            <h2>Explore</h2>
            <nav aria-label="Footer navigation" className="footer-nav">
              {navigation.map(({ label, href }) => <Link href={href} key={href}>{label}</Link>)}
              <Link href={joinUs.href}>{joinUs.label}</Link>
            </nav>
          </div>
          <div className="footer-social">
            <h2>Connect</h2>
            <a href={instagramUrl}><Instagram size={17} aria-hidden /> Instagram</a>
            <p><Linkedin size={17} aria-hidden /> LinkedIn coming soon</p>
            <a href={`mailto:${clubEmail}`}><Mail size={17} aria-hidden /> {clubEmail}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Rotaract Club of SAIT</p>
          <a href="#main-content">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
