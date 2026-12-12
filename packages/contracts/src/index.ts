export interface SiteLogo {
  src: string;
  alt: string;
  chapter?: string;
  /** Width divided by height of the logo file. */
  aspectRatio: number;
  /** Fraction of the logo height at which the navigation bar begins. */
  barStart: number;
  /** Fraction of the logo height at which the wordmark begins horizontally; the tabs align to it. */
  wordmarkX: number;
}

export interface SiteBranding {
  logo: SiteLogo;
  colors: {
    primary: string;
    secondary: string;
  };
}

/** A preconfigured link target outside the site that editors may choose. */
export interface ExternalLink {
  label: string;
  url: string;
}

export interface SiteFooter {
  showContactForm?: boolean;
  wordmark: { name: string; chapter: string };
  addressLines: readonly string[];
  phone?: { label: string; number: string };
  fax?: string;
  email: string;
}

export interface Person {
  id: string;
  name: string;
  image?: string;
  chapter?: string;
  email?: string;
}

export interface Site {
  id: string;
  utilityLinks?: readonly ExternalLink[];
  social?: readonly ExternalLink[];
  submenus?: Readonly<Record<string, readonly ExternalLink[]>>;
  hero?: {
    image: string;
    secondImage?: string;
    panel?: { title: string; description: string; href?: string };
  };
  domain?: string;
  name: string;
  language: string;
  branding: SiteBranding;
  externalLinks: readonly ExternalLink[];
  images?: readonly { label: string; src: string }[];
  files?: readonly { label: string; src: string; bytes?: number }[];
  people?: readonly Person[];
  footer: SiteFooter;
}

export interface PageSnapshot<Content = unknown> {
  pathname: `/${string}`;
  title: string;
  content: Content;
}

export interface SiteSnapshot<Content = unknown, Navigation = unknown> {
  schemaVersion: 1;
  site: Site;
  pages: readonly PageSnapshot<Content>[];
  navigation: Navigation;
}
