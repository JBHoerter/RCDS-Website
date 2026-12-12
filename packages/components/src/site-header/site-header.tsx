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
  const mark = (
    <>
      <img src={logo.src} alt={logo.alt} />
      {logo.chapter && <span aria-hidden="true">{logo.chapter}</span>}
    </>
  );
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
            <span className="rcds-header__logo">{mark}</span>
          ) : (
            <a className="rcds-header__logo" href={homeHref}>
              {mark}
            </a>
          )}
        </div>
      </div>
      <div className="rcds-header__bar">
        <div className="rcds-header__container">
          {!editing && (
            <label className="rcds-menu-toggle">
              <input type="checkbox" aria-controls="site-navigation" />
              Menü
            </label>
          )}
          <nav
            id="site-navigation"
            className="rcds-header__nav"
            aria-label="Hauptnavigation"
          >
            {children}
          </nav>
          <div className="rcds-header__search-flank" aria-hidden="true" />
          <div className="rcds-header__search-wrap" inert={editing}>
            <form
              className="rcds-header__search"
              role="search"
              action="/suche/"
            >
              <input
                type="search"
                name="q"
                placeholder="Suche"
                aria-label="Suche"
              />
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
  /** The current page is the tab's target or below it. */
  active?: boolean;
  /** The current page is exactly the tab's target. */
  current?: boolean;
  /** Forces the dropdown open, as in the editor while the tab is selected. */
  open?: boolean;
  /** The dropdown entries; an empty container shows no dropdown. */
  children?: ReactNode;
}

export function NavTab({
  label,
  href,
  active = false,
  current = false,
  open = false,
  children,
}: NavTabProps) {
  return (
    <div
      className={open ? "rcds-nav-item rcds-nav-item--open" : "rcds-nav-item"}
    >
      <a
        className="rcds-nav-tab"
        href={href}
        aria-current={current ? "page" : active ? "true" : undefined}
      >
        {label}
      </a>
      {children}
    </div>
  );
}

export interface NavDropdownLinkProps {
  label: string;
  href: string;
  /** The current page is the entry's target or below it. */
  active?: boolean;
  /** The current page is exactly the entry's target. */
  current?: boolean;
}

export function NavDropdownLink({
  label,
  href,
  active = false,
  current = false,
}: NavDropdownLinkProps) {
  return (
    <a
      className="rcds-nav-dropdown__link"
      href={href}
      aria-current={current ? "page" : active ? "true" : undefined}
    >
      {label}
    </a>
  );
}
