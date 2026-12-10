"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";

let lastOrigin: { slug: string; link: HTMLAnchorElement } | undefined;

export function getEventOrigin(slug: string) {
  return lastOrigin?.slug === slug && lastOrigin.link.isConnected ? lastOrigin.link : undefined;
}

export function EventOpenLink({ slug, children, className, label, category }: {
  slug: string;
  children: ReactNode;
  className?: string;
  label?: string;
  category?: string;
}) {
  const link = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      href={`/events/${slug}`}
      ref={link}
      scroll={false}
      aria-haspopup="dialog"
      aria-label={label}
      className={className}
      data-category={category}
      onNavigate={() => { if (link.current) lastOrigin = { slug, link: link.current }; }}
    >
      {children}
    </Link>
  );
}
