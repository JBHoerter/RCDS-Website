import type { DemoPageData } from "@rcds/components";
import type { PageSnapshot } from "@rcds/contracts";
import { contentPage } from "./snapshot";

type Block = DemoPageData["content"][number];
type Props<T extends Block["type"]> = Omit<
  Extract<Block, { type: T }>["props"],
  "id"
>;
type Details = DemoPageData["root"]["props"];

export function page(
  pathname: PageSnapshot["pathname"],
  title: string,
  blocks: Block[],
  details: Details = {},
) {
  // A Puck document owns its IDs. Reusing a block on two pages creates independent copies.
  const content = blocks.map((block, index) => {
    const copy = structuredClone(block);
    copy.props.id = block.type + "-" + (index + 1);
    if (copy.type === "Columns") {
      const children = [...copy.props.left, ...copy.props.right];
      children.forEach((child, i) => {
        child.props.id = copy.props.id + "-" + child.type + "-" + (i + 1);
      });
    }
    return copy;
  });
  return contentPage(pathname, title, content, details);
}

export function columns(left: Block[], right: Block[]): Block {
  return { type: "Columns", props: { id: "", left, right } };
}

export function text(
  body: string,
  heading = "",
  columns?: Props<"TextBlock">["columns"],
  icon?: string,
): Block {
  return { type: "TextBlock", props: { id: "", heading, body, columns, icon } };
}

export function photos(label: string, ...sources: string[]): Block {
  return {
    type: "Images",
    props: {
      id: "",
      layout: sources.length > 1 ? "strip" : "grid",
      enlarge: true,
      images: sources.map((src, index) => ({
        src,
        alt: sources.length === 1 ? label : label + " · Bild " + (index + 1),
        caption: "",
      })),
    },
  };
}

type Destination = [
  title: string,
  href: string,
  description?: string,
  image?: string,
];
export function cards(links: Destination[], action = "Zur Seite"): Block {
  return {
    type: "LinkCards",
    props: {
      id: "",
      cards: links.map(([title, href, description = "", image = ""]) => ({
        title,
        href,
        description,
        action,
        image,
        alt: "",
      })),
    },
  };
}

export function profiles(
  people: Props<"People">["people"],
  heading = "",
  layout: Props<"People">["layout"] = "cards",
): Block {
  return {
    type: "People",
    props: { id: "", layout, heading, people },
  };
}

export function board(people: Props<"People">["people"]): Block {
  return profiles(people, "", "board");
}

export function downloads(
  files: [label: string, src: string, title?: string][],
  heading = "",
  layout?: Props<"Downloads">["layout"],
): Block {
  return {
    type: "Downloads",
    props: {
      id: "",
      heading,
      layout,
      files: files.map(([label, src, title]) => ({ label, src, title })),
    },
  };
}

export function list(
  collection: Props<"CollectionList">["collection"],
  heading = "",
  limit = 0,
  layout?: Props<"CollectionList">["layout"],
): Block {
  return {
    type: "CollectionList",
    props: {
      id: "",
      heading,
      collection,
      order: collection === "events" ? "asc" : "desc",
      limit,
      layout,
      empty:
        collection === "events"
          ? "Zurzeit sind keine Termine angekündigt."
          : "Zurzeit gibt es keine Beiträge.",
    },
  };
}

export function form(
  preset: Props<"Form">["preset"],
  fields: Partial<Props<"Form">> = {},
): Block {
  return { type: "Form", props: { id: "", preset, ...fields } };
}
