"use client";

import { Instagram, Linkedin, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { homeHref, instagramUrl, joinUs, linkedinUrl, navigation } from "../data/club";
import { ClubLogo } from "./club-logo";
import { HomeLink } from "./home-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 63rem)");
    const closeOnDesktop = () => { if (!mobile.matches) drawer.current?.close(); };
    mobile.addEventListener("change", closeOnDesktop);
    return () => mobile.removeEventListener("change", closeOnDesktop);
  }, []);

  const closeMenu = () => drawer.current?.close();
  const currentPage = (href: string): "page" | undefined => {
    const path = href.split("#")[0];
    return (pathname === path || (path !== "/" && pathname.startsWith(`${path}/`))) ? "page" : undefined;
  };

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <HomeLink className="logo-link"><ClubLogo /></HomeLink>
        <button
          type="button"
          className="menu-toggle"
          aria-controls="mobile-menu"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => {
            if (!drawer.current) return;
            drawer.current.showModal();
            setIsOpen(true);
          }}
        >
          <Menu aria-hidden />
          <span className="sr-only">Open menu</span>
        </button>
        <nav id="primary-nav" aria-label="Main navigation" className="primary-nav">
          {navigation.map(({ label, href }) => href === homeHref
            ? <HomeLink key={href} aria-current={currentPage(href)}>{label}</HomeLink>
            : <Link key={href} href={href} aria-current={currentPage(href)}>{label}</Link>)}
          <a href={joinUs.href} className="button button-primary nav-join">{joinUs.label}</a>
        </nav>
      </div>
      <dialog id="mobile-menu" ref={drawer} className="mobile-menu" aria-label="Site menu" onClose={() => setIsOpen(false)}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <HomeLink className="logo-link" onClick={closeMenu}><ClubLogo /></HomeLink>
            <button className="menu-toggle" type="button" onClick={closeMenu} autoFocus>
              <X aria-hidden />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            {navigation.map(({ label, href }, index) => {
              const props = { "aria-current": currentPage(href), onClick: closeMenu, style: { "--link-index": index } as CSSProperties };
              return href === homeHref
                ? <HomeLink key={href} {...props}>{label}</HomeLink>
                : <Link key={href} href={href} {...props}>{label}</Link>;
            })}
          </nav>
          <div className="mobile-menu-footer">
            <a href={joinUs.href} className="button button-primary" onClick={closeMenu}>{joinUs.label}</a>
            <div className="mobile-menu-socials">
              <a className="menu-toggle" href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Rotaract SAIT on Instagram">
                <Instagram size={21} aria-hidden />
              </a>
              <a className="menu-toggle" href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="Rotaract SAIT on LinkedIn">
                <Linkedin size={21} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
