"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { homeHref } from "../data/club";

type HomeLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  backToTop?: boolean;
};

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function HomeLink({ backToTop, ...props }: HomeLinkProps) {
  const isHome = usePathname() === homeHref;

  if (backToTop && !isHome) return <a href="#main-content">{props.children}</a>;

  return (
    <Link
      {...props}
      href={homeHref}
      onNavigate={(event) => {
        if (!isHome) return;
        event.preventDefault();
        if (window.location.hash || window.location.search) {
          window.history.replaceState(window.history.state, "", homeHref);
        }
        // This scroll only follows an explicit Home, logo, or Back to top activation.
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      }}
    />
  );
}

type HomeSectionLinkProps = Pick<ComponentProps<"a">, "children" | "className"> & {
  href: `#${string}`;
};

export function HomeSectionLink({ href, ...props }: HomeSectionLinkProps) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const section = document.getElementById(href.slice(1));
        if (!section) return;

        event.preventDefault();
        if (window.location.hash !== href) window.history.pushState(window.history.state, "", href);
        section.focus({ preventScroll: true });
        section.scrollIntoView({ block: "start", behavior: scrollBehavior() });
      }}
    />
  );
}
