export interface Site {
  id: string;
  name: string;
  language: string;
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
