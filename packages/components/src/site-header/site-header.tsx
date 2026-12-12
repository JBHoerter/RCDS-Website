import type { CSSProperties, ReactNode } from "react";
import type { SiteBranding } from "@rcds/contracts";
import "@fontsource/roboto/400.css";
import "@fontsource/open-sans/400.css";
import "@fontsource/open-sans/700.css";
import "./site-header.css";

export interface SiteHeaderProps {
  branding: SiteBranding;
  homeHref?: string;
  /** Renders the header inert except for its tabs, as in the editor. */
  editing?: boolean;
  /** The navigation tabs. */
  children: ReactNode;
}

export function SiteHeader({
  branding,
  homeHref = "/",
  editing = false,
  children,
}: SiteHeaderProps) {
  const { logo, colors } = branding;
  const style = {
    "--rcds-primary": colors.primary,
    "--rcds-secondary": colors.secondary,
    "--rcds-logo-aspect": logo.aspectRatio,
    "--rcds-logo-bar-start": logo.barStart,
    "--rcds-logo-wordmark-x": logo.wordmarkX,
  } as CSSProperties;

  return (
    <header
      className={editing ? "rcds-header rcds-header--editing" : "rcds-header"}
      style={style}
    >
      <div className="rcds-header__top">
        <div className="rcds-header__container">
          {editing ? (
            <span className="rcds-header__logo">
              <img src={logo.src} alt={logo.alt} />
            </span>
          ) : (
            <a className="rcds-header__logo" href={homeHref}>
              <img src={logo.src} alt={logo.alt} />
            </a>
          )}
        </div>
      </div>
      <div className="rcds-header__bar">
        <div className="rcds-header__container">
          <nav className="rcds-header__nav" aria-label="Hauptnavigation">
            {children}
          </nav>
          <div className="rcds-header__search-flank" aria-hidden="true" />
          <div className="rcds-header__search-wrap" inert={editing}>
            <form className="rcds-header__search" role="search">
              <input type="search" placeholder="Suche" aria-label="Suche" />
              <button type="submit" aria-label="Suchen">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  aria-hidden="true"
                >
                  <circle cx="10" cy="10" r="7" />
                  <path d="M15.2 15.2 22 22" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  );
}

export interface NavTabProps {
  label: string;
  href: string;
  active?: boolean;
}

export function NavTab({ label, href, active = false }: NavTabProps) {
  return (
    <a
      className="rcds-nav-tab"
      href={href}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </a>
  );
}
