"use client";

import { ArrowUpRight, ChevronRight, CircleUserRound, LogOut, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { adminGroups, adminHref, getAdminSection } from "./sections";
import styles from "./admin.module.css";

function SidebarContent({ path, account, close }: { path: string; account: string; close?: () => void }) {
  return (
    <>
      <div className={styles.brand}>
        <Image className={styles.logo} src="/logos/rotaract-sait.png" width={114} height={57} alt="Rotaract Club of SAIT" unoptimized />
        <span className={styles.compactBrand} aria-hidden="true">R</span>
        {close && <button className={styles.iconButton} type="button" aria-label="Close dashboard navigation" onClick={close}><X size={19} /></button>}
      </div>
      <nav aria-label="Dashboard" className={styles.sidebarNav}>
        {adminGroups.map((group) => (
          <div className={styles.navGroup} key={group.label}>
            <p className={styles.navLabel}>{group.label}</p>
            {group.items.map(({ id, label, icon: Icon }) => {
              const href = adminHref(id);
              return (
                <Link
                  key={href}
                  href={href}
                  onNavigate={close}
                  aria-current={href === path ? "page" : undefined}
                  aria-label={label}
                  title={label}
                  className={styles.navLink}
                >
                  <Icon size={17} strokeWidth={1.75} aria-hidden />
                  <span>{label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className={styles.account}>
        <CircleUserRound size={22} strokeWidth={1.6} aria-hidden />
        <div className={styles.accountText}><strong>{account}</strong><span>Accounts are not connected</span></div>
        <button className={styles.iconButton} type="button" disabled aria-label="Sign out unavailable in local preview" title="Sign out will be available when accounts are connected">
          <LogOut size={16} aria-hidden />
        </button>
      </div>
    </>
  );
}

export function AdminShell({ account, children }: { account: string; children: ReactNode }) {
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const current = getAdminSection(path.split("/")[2] ?? "")?.label ?? "Overview";
  const close = () => drawer.current?.close();

  useEffect(() => {
    const desktop = matchMedia("(min-width: 58rem)");
    const closeOnDesktop = () => { if (desktop.matches) drawer.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className={styles.frame} data-collapsed={collapsed}>
      <a className={styles.skipLink} href="#admin-main">Skip to dashboard content</a>
      <aside id="admin-sidebar" className={styles.sidebar}>
        <SidebarContent path={path} account={account} />
      </aside>
      <dialog
        ref={drawer}
        id="admin-mobile-navigation"
        aria-label="Dashboard navigation"
        className={styles.mobileDrawer}
        onClose={() => setMenuOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div className={styles.drawerInterior}><SidebarContent path={path} account={account} close={close} /></div>
      </dialog>
      <div className={styles.workspace}>
        <header className={styles.topbar}>
          <button aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} aria-controls="admin-sidebar" aria-expanded={!collapsed} type="button" className={`${styles.iconButton} ${styles.desktopToggle}`} onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
          </button>
          <button className={`${styles.iconButton} ${styles.mobileToggle}`} type="button" aria-label="Open dashboard navigation" aria-haspopup="dialog" aria-controls="admin-mobile-navigation" aria-expanded={menuOpen} onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            drawer.current?.showModal();
            setMenuOpen(true);
          }}>
            <Menu size={21} />
          </button>
          <div className={styles.breadcrumb}>
            <Link href="/admin">Workspace</Link><ChevronRight size={13} aria-hidden /><span aria-current="page">{current}</span>
          </div>
          <span className={styles.localBadge}>Local preview</span>
          <a className={styles.headerPreview} href="/" target="_blank" rel="noopener noreferrer">View website <ArrowUpRight size={15} aria-hidden /></a>
        </header>
        <main id="admin-main" className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
