import type {
  ComponentConfig,
  RichText,
  RichtextField,
} from "@puckeditor/core";
import { imageField } from "./media";
import type { PageMetadata } from "./puck-config";

type Column = { heading: string; values: string };

export type TextBlockProps = {
  heading: string;
  /** Original plain-text snapshots. Converted when opened in the editor. */
  text?: string;
  body?: RichText;
  icon?: string;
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
    icon: {
      ...imageField(metadata as PageMetadata),
      label: "Symbol links (optional)",
    },
  }),
  defaultProps: {
    heading: "Überschrift",
    body: "<p>Ein kurzer Beispieltext.</p>",
    attribution: "",
    columns: [],
    references: [],
  },
  render: ({
    heading,
    text,
    body,
    icon,
    attribution,
    columns,
    references,
    puck,
  }) => (
    <section className="rcds-block rcds-text">
      {heading && <h2>{heading}</h2>}
      {icon &&
        (puck.metadata as PageMetadata).images.some(
          (image) => image.src === icon,
        ) && (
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
    </section>
  ),
};
