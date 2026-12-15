import type {
  ComponentConfig,
  RichText,
  RichtextField,
} from "@puckeditor/core";
import { illustrationField, imageField } from "./media";
import type { PageMetadata } from "./puck-config";

type Column = { heading: string; values: string };

export type TextBlockProps = {
  heading: string;
  /** Original plain-text snapshots. Converted when opened in the editor. */
  text?: string;
  body?: RichText;
  icon?: string;
  illustration?: { src: string; alt: string };
  imageLeft?: boolean;
  justify?: boolean;
  attribution?: string;
  columns?: Column[];
  references?: { source: string }[];
};

export const richTextField = {
  type: "richtext",
  contentEditable: false,
  options: {
    heading: { levels: [2, 3, 4] },
    code: false,
    codeBlock: false,
    link: { openOnClick: false },
  },
} satisfies RichtextField;

function TextTable({ columns }: { columns: Column[] }) {
  const values = columns.map((column) => column.values.split(/\r?\n/));
  const rowCount = Math.max(...values.map((column) => column.length));
  return (
    <div className="rcds-table">
      <table>
        <thead>
          <tr>
            {columns.map((column, i) => (
              <th key={i} scope="col">
                {column.heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rowCount }, (_, row) => (
            <tr key={row}>
              {values.map((cells, i) => (
                <td key={i}>{cells[row]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const textConfig: ComponentConfig<TextBlockProps> = {
  label: "Text",
  fields: {
    heading: { type: "text", label: "Überschrift" },
    body: { ...richTextField, label: "Text" },
    icon: { ...imageField(), label: "Symbol links (optional)" },
    illustration: illustrationField("Bild neben dem Text"),
    imageLeft: {
      type: "radio",
      label: "Bildposition auf breiten Bildschirmen",
      options: [
        { label: "Rechts", value: false },
        { label: "Links", value: true },
      ],
    },
    justify: {
      type: "radio",
      label: "Textausrichtung auf breiten Bildschirmen",
      options: [
        { label: "Linksbündig", value: false },
        { label: "Blocksatz", value: true },
      ],
    },
    attribution: { type: "text", label: "Quelle des Zitats (optional)" },
    columns: {
      type: "array",
      label: "Tabellenspalten",
      defaultItemProps: { heading: "", values: "" },
      getItemSummary: (column) => column.heading || "Spalte",
      arrayFields: {
        heading: { type: "text", label: "Spaltenüberschrift" },
        values: { type: "textarea", label: "Werte (eine Zeile pro Eintrag)" },
      },
    },
    references: {
      type: "array",
      label: "Quellen",
      defaultItemProps: { source: "" },
      getItemSummary: (item) => item.source || "Quelle",
      arrayFields: { source: { type: "text", label: "Quellenangabe" } },
    },
  },
  resolveFields: (_, { fields, metadata }) => ({
    ...fields,
    illustration: illustrationField(
      "Bild neben dem Text",
      metadata as PageMetadata,
    ),
    icon: {
      ...imageField(metadata as PageMetadata),
      label: "Symbol links (optional)",
    },
  }),
  defaultProps: {
    heading: "Überschrift",
    body: "<p>Ein kurzer Beispieltext.</p>",
    justify: false,
    imageLeft: false,
    attribution: "",
    columns: [],
    references: [],
  },
  render: ({
    heading,
    text,
    body,
    icon,
    illustration,
    imageLeft,
    justify,
    attribution,
    columns,
    references,
    puck,
  }) => {
    const { images, context } = puck.metadata as PageMetadata;
    const photo = images.find((image) => image.src === illustration?.src);
    const copy = (
      <>
        {heading && <h2>{heading}</h2>}
        {icon && images.some((image) => image.src === icon) && (
          <img className="rcds-text__icon" src={icon} alt="" loading="lazy" />
        )}
        {text !== undefined ? (
          <p style={{ whiteSpace: "pre-line" }}>{text}</p>
        ) : (
          body
        )}
        {attribution && <cite>{attribution}</cite>}
        {!!columns?.length && <TextTable columns={columns} />}
        {!!references?.length && (
          <ol className="rcds-references">
            {references.map(({ source }, i) => (
              <li key={i}>{source}</li>
            ))}
          </ol>
        )}
      </>
    );
    const textClass = `rcds-block rcds-text${justify ? " rcds-text--justify" : ""}`;
    return photo ? (
      <section
        className={`${textClass} rcds-text--illustrated${imageLeft ? " rcds-text--image-left" : ""}`}
      >
        <div className="rcds-text__copy">{copy}</div>
        <div className="rcds-text__illustration">
          {context === "website" ? (
            <a
              href={photo.src}
              target="_blank"
              rel="noopener"
              aria-label={`${illustration?.alt || photo.label} vergrößern (neuer Tab)`}
            >
              <img src={photo.src} alt={illustration?.alt ?? ""} />
            </a>
          ) : (
            <img src={photo.src} alt={illustration?.alt ?? ""} />
          )}
        </div>
      </section>
    ) : (
      <section className={textClass}>{copy}</section>
    );
  },
};
