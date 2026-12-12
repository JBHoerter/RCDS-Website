import type { Config, Data, Slot } from "@puckeditor/core";
import type { PageSnapshot, Site, SiteBranding } from "@rcds/contracts";
import { NavTab, SiteHeader } from "./site-header/site-header";

export const MAX_NAV_TABS = 7;

export interface LinkTarget {
  label: string;
  value: string;
}

export interface NavigationMetadata {
  branding: SiteBranding;
  /** Pathname of the rendered page; omitted in the editor. */
  currentPath?: string;
  /** Pages of the site and preconfigured external links. */
  linkTargets: readonly LinkTarget[];
}

interface NavTabFields {
  label: string;
  href: string;
}

type NavigationComponents = {
  NavTab: NavTabFields;
};

type NavigationRoot = {
  tabs: Slot;
};

export type NavigationData = Data<NavigationComponents, NavigationRoot>;

function asMetadata(metadata: object): NavigationMetadata {
  return metadata as NavigationMetadata;
}

export function isActiveHref(href: string, currentPath?: string): boolean {
  if (!currentPath || !href.startsWith("/")) {
    return false;
  }
  if (href === "/") {
    return currentPath === "/";
  }
  const base = href.replace(/\/+$/, "");
  return currentPath === base || currentPath.startsWith(`${base}/`);
}

export const navigationConfig: Config<{
  components: NavigationComponents;
  root: NavigationRoot;
}> = {
  root: {
    fields: {
      tabs: { type: "slot", allow: ["NavTab"] },
    },
    defaultProps: { tabs: [] },
    render: ({ tabs: Tabs, puck }) => (
      <SiteHeader
        branding={asMetadata(puck.metadata).branding}
        editing={puck.isEditing}
      >
        <Tabs as="div" className="rcds-main-nav" />
      </SiteHeader>
    ),
  },
  components: {
    NavTab: {
      label: "Tab",
      fields: {
        label: { type: "text", label: "Beschriftung" },
        href: { type: "select", label: "Ziel", options: [] },
      },
      resolveFields: (_data, { fields, metadata }) => ({
        ...fields,
        href: {
          type: "select",
          label: "Ziel",
          options: [...asMetadata(metadata).linkTargets],
        },
      }),
      defaultProps: { label: "Neuer Tab", href: "/" },
      render: ({ label, href, puck }) => (
        <NavTab
          label={label}
          href={href}
          active={isActiveHref(href, asMetadata(puck.metadata).currentPath)}
        />
      ),
    },
  },
};

export function countNavTabs(data: NavigationData): number {
  return data.root.props?.tabs.length ?? 0;
}

export function linkTargetsForSite(
  site: Pick<Site, "externalLinks">,
  pages: readonly Pick<PageSnapshot, "pathname" | "title">[],
): LinkTarget[] {
  return [
    ...pages.map(({ pathname, title }) => ({
      label: `${title} (${pathname})`,
      value: pathname,
    })),
    ...site.externalLinks.map(({ label, url }) => ({
      label: `${label} (extern)`,
      value: url,
    })),
  ];
}
