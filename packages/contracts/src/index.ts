export interface SiteFooter {
  wordmark: { name: string; chapter: string };
  addressLines: readonly string[];
  phone?: { label: string; number: string };
  fax?: string;
  email: string;
}

export interface Site {
  id: string;
  name: string;
  language: string;
  footer: SiteFooter;
}

export interface PageSnapshot<Content = unknown> {
  pathname: `/${string}`;
  title: string;
  content: Content;
}

export interface SiteSnapshot<Content = unknown> {
  schemaVersion: 1;
  site: Site;
  pages: readonly PageSnapshot<Content>[];
}
