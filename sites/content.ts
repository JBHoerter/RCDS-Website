import type { DemoPageData } from "@rcds/components";
import type { PageSnapshot } from "@rcds/contracts";
import { contentPage } from "./snapshot";
import type { SiteId } from "./domains";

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
    return copy;
  });
  return contentPage(pathname, title, content, details);
}

export function text(
  body: string,
  heading = "",
  columns?: Props<"TextBlock">["columns"],
): Block {
  return { type: "TextBlock", props: { id: "", heading, body, columns } };
}

const scenes: Record<SiteId, string> = {
  bayern: "Studierende auf dem Weg zum Münchner Maximilianeum",
  augsburg: "Augsburger Rathaus und Perlachturm",
  bamberg: "Altes Rathaus an der Regnitz",
  bayreuth: "Markgräfliches Opernhaus in Bayreuth",
  eichstaett: "Blick über das Altmühltal",
  erlangen: "Erlanger Schlossgarten",
  hfp: "Königsplatz in München",
  lmu: "Universitätsgebäude am Geschwister-Scholl-Platz",
  tum: "Studierende auf dem Campus in Garching",
  nuernberg: "Nürnberger Altstadt mit Kaiserburg",
  passau: "Blick auf die Passauer Altstadt",
  regensburg: "Steinerne Brücke und Regensburger Dom",
  wuerzburg: "Festung Marienberg über dem Main",
};

export function illustration(id: SiteId) {
  return {
    src: "/standorte/" + id + ".webp",
    label: "Illustration · " + scenes[id],
  };
}

export function photo(id: SiteId): Block {
  const { src, label } = illustration(id);
  return {
    type: "Images",
    props: {
      id: "",
      layout: "grid",
      enlarge: false,
      images: [{ src, alt: label, caption: "" }],
    },
  };
}

type Destination = [
  title: string,
  href: string,
  description?: string,
  chapter?: SiteId,
];
export function cards(links: Destination[], action = "Zur Seite"): Block {
  return {
    type: "LinkCards",
    props: {
      id: "",
      cards: links.map(([title, href, description = "", chapter]) => ({
        title,
        href,
        description,
        action,
        image: chapter ? illustration(chapter).src : "",
        alt: chapter ? illustration(chapter).label : "",
      })),
    },
  };
}

export function profiles(
  people: Props<"People">["people"],
  heading = "",
): Block {
  return {
    type: "People",
    props: { id: "", layout: "cards", heading, people },
  };
}

export function downloads(files: [label: string, src: string][]): Block {
  return {
    type: "Downloads",
    props: {
      id: "",
      heading: "",
      files: files.map(([label, src]) => ({ label, src })),
    },
  };
}

export function list(
  collection: Props<"CollectionList">["collection"],
  heading = "",
  limit = 0,
): Block {
  return {
    type: "CollectionList",
    props: {
      id: "",
      heading,
      collection,
      order: collection === "events" ? "asc" : "desc",
      limit,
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
