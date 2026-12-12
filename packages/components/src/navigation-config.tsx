import { createUsePuck } from "@puckeditor/core";
import type {
  Config,
  Data,
  Fields,
  Slot,
  SlotComponent,
} from "@puckeditor/core";
import type { PageSnapshot, Site, SiteBranding } from "@rcds/contracts";
import {
  NavDropdownLink,
  NavTab,
  SiteHeader,
  type NavTabProps,
} from "./site-header/site-header";

export const MAX_NAV_TABS = 7;

export interface LinkTarget {
  label: string;
  value: string;
}

export interface NavigationMetadata {
  branding: SiteBranding;
  hero?: Site["hero"];
  utilityLinks?: Site["utilityLinks"];
  /** Pathname of the rendered page; omitted in the editor. */
  currentPath?: string;
  /** Pages of the site and preconfigured external links. */
  linkTargets: readonly LinkTarget[];
}

interface NavLinkFields {
  label: string;
  href: string;
}

interface NavTabFields extends NavLinkFields {
  /** Entries of the dropdown menu that opens on hover; empty for none. */
  items: Slot;
}

interface DropdownFields extends NavLinkFields {
  links?: NavLinkFields[];
}

type NavigationComponents = {
  NavTab: NavTabFields;
  NavDropdownItem: DropdownFields;
};

type NavigationRoot = {
  tabs: Slot;
};

export type NavigationData = Data<NavigationComponents, NavigationRoot>;

function asMetadata(metadata: object): NavigationMetadata {
  return metadata as NavigationMetadata;
}

function normalizePath(path: string): string {
  return path === "/" ? path : path.replace(/\/+$/, "");
}

export function isCurrentHref(href: string, currentPath?: string): boolean {
  return (
    !!currentPath &&
    href.startsWith("/") &&
    normalizePath(href) === normalizePath(currentPath)
  );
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
        hero={asMetadata(puck.metadata).hero}
        utilityLinks={asMetadata(puck.metadata).utilityLinks}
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
        href: linkField(),
        items: {
          type: "slot",
          label: "Dropdown-Einträge",
          allow: ["NavDropdownItem"],
        },
      },
      resolveFields: (_data, { fields, metadata }) => ({
        ...fields,
        href: linkField(metadata),
      }),
      defaultProps: { label: "Neuer Tab", href: "/", items: [] },
      render: ({ id, label, href, items, puck }) => {
        const { currentPath } = asMetadata(puck.metadata);
        const props: EditableNavTabProps = {
          id,
          label,
          href,
          active: isActiveHref(href, currentPath),
          current: isCurrentHref(href, currentPath),
          items,
        };
        return puck.isEditing ? (
          <EditableNavTab {...props} />
        ) : (
          <NavTab {...props}>
            <Items items={items} />
          </NavTab>
        );
      },
    },
    NavDropdownItem: {
      label: "Dropdown-Eintrag",
      fields: dropdownFields(),
      resolveFields: (_data, { metadata }) => dropdownFields(metadata),
      defaultProps: { label: "Neuer Eintrag", href: "/", links: [] },
      render: ({ label, href, links, puck }) => {
        const { currentPath } = asMetadata(puck.metadata);
        return (
          <NavDropdownLink
            label={label}
            href={href}
            links={links?.map((link) => ({
              label: link.label,
              url: link.href,
              current: isCurrentHref(link.href, currentPath),
            }))}
            active={isActiveHref(href, currentPath)}
            current={isCurrentHref(href, currentPath)}
          />
        );
      },
    },
  },
};

function dropdownFields(metadata?: object): Fields<DropdownFields> {
  const fields: Fields<NavLinkFields> = {
    label: { type: "text", label: "Beschriftung" },
    href: linkField(metadata),
  };
  return {
    ...fields,
    links: {
      type: "array",
      label: "Untermenü",
      defaultItemProps: { label: "Neuer Eintrag", href: "/" },
      getItemSummary: (link) => link.label || "Eintrag",
      arrayFields: fields,
    },
  };
}

function linkField(metadata?: object) {
  return {
    type: "select" as const,
    label: "Ziel",
    options: metadata ? [...asMetadata(metadata).linkTargets] : [],
  };
}

function Items({ items: Slot }: { items: SlotComponent }) {
  return <Slot as="div" className="rcds-nav-dropdown" />;
}

const usePuck = createUsePuck<typeof navigationConfig>();

interface EditableNavTabProps extends Omit<NavTabProps, "children"> {
  id: string;
  items: SlotComponent;
}

/**
 * Keeps the dropdown open while the tab or one of its entries is selected, so editors can change it,
 * and opens every dropdown during a drag, so new entries can be dropped into empty ones.
 */
function EditableNavTab({ id, items, ...props }: EditableNavTabProps) {
  const open = usePuck(({ appState, selectedItem, getSelectorForId }) => {
    if (appState.ui.isDragging) {
      return true;
    }
    const selectedId = selectedItem?.props.id;
    return (
      !!selectedId &&
      (selectedId === id ||
        getSelectorForId(selectedId)?.zone === `${id}:items`)
    );
  });
  return (
    <NavTab {...props} open={open}>
      <Items items={items} />
    </NavTab>
  );
}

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
