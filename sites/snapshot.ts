import type { DemoPageData, NavigationData } from "@rcds/components";
import type { ExternalLink, PageSnapshot, SiteBranding } from "@rcds/contracts";

export function pageBlocks(data: DemoPageData) {
  return data.content.flatMap((block) =>
    block.type === "Columns"
      ? [...block.props.left, ...block.props.right]
      : [block],
  );
}

export function contentPage(
  pathname: PageSnapshot["pathname"],
  title: string,
  content: DemoPageData["content"],
  details: DemoPageData["root"]["props"] = {},
): PageSnapshot<DemoPageData> {
  return { pathname, title, content: { root: { props: details }, content } };
}

export const bayernBranding: SiteBranding = {
  logo: {
    src: "/branding/rcds-bayern.svg",
    alt: "RCDS Bayern",
    aspectRatio: 1.6306,
    barStart: 0.7022,
    wordmarkX: 0.8694,
  },
  colors: { primary: "#3060aa", secondary: "#86bbe6" },
};

type NavLink = readonly [label: string, href: string];

// Earlier demo revisions share site IDs with Bayern and TUM but use other page paths.
export function findMissingPageLink(
  data: NavigationData,
  pages: readonly PageSnapshot<unknown>[],
) {
  const paths = new Set<string>(pages.map((page) => page.pathname));
  function missing(href: string) {
    return href.startsWith("/") && !paths.has(href.replace(/\/+$/, "") || "/");
  }
  for (const { props } of data.root.props?.tabs ?? []) {
    if (missing(props.href)) return props;
    if ("items" in props) {
      for (const item of props.items ?? []) {
        if (missing(item.props.href)) return item.props;
        if (item.type === "NavDropdownItem") {
          const link = item.props.links?.find(({ href }) => missing(href));
          if (link) return link;
        }
      }
    }
  }
}

export function navigation(
  siteId: string,
  tabs: readonly (readonly [...NavLink, items?: readonly NavLink[]])[],
  submenus: Record<string, ExternalLink[]> = {},
): NavigationData {
  return {
    root: {
      props: {
        tabs: tabs.map(([label, href, items = []], index) => {
          const id = `${siteId}-tab-${index + 1}`;
          return {
            type: "NavTab",
            props: {
              id,
              label,
              href,
              items: items.map(([label, href], item) => ({
                type: "NavDropdownItem",
                props: {
                  id: `${id}-item-${item + 1}`,
                  label,
                  href,
                  links:
                    submenus[href]?.map(({ label, url }) => ({
                      label,
                      href: url,
                    })) ?? [],
                },
              })),
            },
          };
        }),
      },
    },
    content: [],
  };
}
