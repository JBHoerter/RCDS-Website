import type { Config, Data } from "@puckeditor/core";
import type { PageSnapshot, Site } from "@rcds/contracts";
import { linkCardsConfig, type LinkCardsProps } from "./link-cards/link-cards";
import { linkTargetsForSite } from "./navigation-config";
import { textConfig, type TextBlockProps } from "./text-block";
import {
  imagesConfig,
  downloadsConfig,
  type ImagesProps,
  type DownloadsProps,
} from "./media";
import { peopleConfig, type PeopleProps } from "./people";
import {
  listConfig,
  pageRoot,
  type PageDetails,
  type ListProps,
} from "./collections";
import { formConfig, type FormProps } from "./form";
import { columnsConfig, type ColumnsProps } from "./columns";
import "./page.css";

type DemoComponents = {
  Columns: ColumnsProps;
  TextBlock: TextBlockProps;
  LinkCards: LinkCardsProps;
  Images: ImagesProps;
  Downloads: DownloadsProps;
  People: PeopleProps;
  CollectionList: ListProps;
  Form: FormProps;
};

export type DemoPageData = Data<DemoComponents, PageDetails>;

export function pageEditorData(data: DemoPageData): DemoPageData {
  return {
    ...data,
    content: data.content.map((block) => {
      if (block.type !== "TextBlock" || block.props.text === undefined)
        return block;
      const { text, ...props } = block.props;
      const escaped = text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replace(/\r?\n/g, "<br>");
      return { ...block, props: { ...props, body: `<p>${escaped}</p>` } };
    }),
  };
}

export function pageMetadataForSite(
  site: Site,
  pages: readonly PageSnapshot<DemoPageData>[],
  context: "admin" | "website",
) {
  return {
    context,
    primary: site.branding.colors.primary,
    linkTargets: linkTargetsForSite(site, pages),
    images: site.images ?? [],
    files: site.files ?? [],
    people: site.people ?? [],
    entries: pages.flatMap(({ pathname, title, content }) => {
      const props = content.root.props;
      return props?.collection ? [{ ...props, pathname, title }] : [];
    }),
  };
}

export type PageMetadata = ReturnType<typeof pageMetadataForSite>;

export const puckConfig: Config<DemoComponents, PageDetails> = {
  root: pageRoot,
  components: {
    Columns: columnsConfig,
    TextBlock: textConfig,
    Images: imagesConfig,
    LinkCards: linkCardsConfig,
    Downloads: downloadsConfig,
    People: peopleConfig,
    CollectionList: listConfig,
    Form: formConfig,
  },
};
