import type { Config, Data } from "@puckeditor/core";
import type { PageSnapshot, Site } from "@rcds/contracts";
import { linkCardsConfig, type LinkCardsProps } from "./link-cards/link-cards";
import { linkTargetsForSite } from "./navigation-config";
import { TextBlock, type TextBlockProps } from "./text-block";

type DemoComponents = {
  TextBlock: TextBlockProps;
  LinkCards: LinkCardsProps;
};

export type DemoPageData = Data<DemoComponents>;

export function pageMetadataForSite(
  site: Site,
  pages: readonly PageSnapshot[],
  context: "admin" | "website",
) {
  return {
    context,
    primary: site.branding.colors.primary,
    linkTargets: linkTargetsForSite(site, pages),
    images: site.images ?? [],
  };
}

export const puckConfig: Config<DemoComponents> = {
  components: {
    LinkCards: linkCardsConfig,
    TextBlock: {
      label: "Textblock",
      fields: {
        heading: { type: "text", label: "Überschrift" },
        text: { type: "textarea", label: "Text" },
      },
      defaultProps: {
        heading: "Beispielüberschrift",
        text: "Ein kurzer Beispieltext.",
      },
      render: TextBlock,
    },
  },
};
