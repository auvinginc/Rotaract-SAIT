"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { navigation } from "../data/club";
import { ClubLogo } from "./club-logo";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (isOpen && event.key === "Escape") {
          setIsOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="shell header-inner">
        <a href="#home" className="logo-link" onClick={() => setIsOpen(false)}>
          <ClubLogo />
        </a>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-controls="primary-nav"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
        </button>
        <nav id="primary-nav" aria-label="Main navigation" className={isOpen ? "primary-nav is-open" : "primary-nav"}>
          {navigation.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setIsOpen(false)}>{label}</a>
          ))}
          <a href="#get-involved" className="button button-primary nav-join" onClick={() => setIsOpen(false)}>Join Us</a>
        </nav>
      </div>
    </header>
  );
}
