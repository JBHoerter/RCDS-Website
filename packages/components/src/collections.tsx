import type {
  ComponentConfig,
  RootConfig,
  CustomField,
} from "@puckeditor/core";
import type { PageMetadata } from "./puck-config";

const collections = [
  { label: "Presse", value: "press" },
  { label: "Themen", value: "topics" },
  { label: "Berichte", value: "reports" },
  { label: "Termine", value: "events" },
] as const;
type Collection = (typeof collections)[number]["value"];

export type PageDetails = {
  collection?: Collection | "";
  summary?: string;
  highlights?: { label: string }[];
  date?: string;
  endDate?: string;
  time?: string;
  endTime?: string;
  location?: string;
  registration?: string;
  byline?: string;
  backLink?: string;
};

function dateField(
  label: string,
  type: "date" | "time" = "date",
): CustomField<string | undefined> {
  return {
    type: "custom",
    label,
    render: ({ id, value, onChange, readOnly }) => (
      <input
        id={id}
        aria-label={label}
        className="rcds-date-field"
        type={type}
        value={value ?? ""}
        readOnly={readOnly}
        onChange={(event) => onChange(event.target.value)}
      />
    ),
  };
}

const dateFormat = new Intl.DateTimeFormat("de-DE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function displayDate(value?: string) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}

export function EntryDetails({
  entry,
  overview = false,
}: {
  entry: PageDetails;
  overview?: boolean;
}) {
  const event = entry.collection === "events";
  const start = displayDate(entry.date);
  const end =
    event && entry.endDate !== entry.date ? displayDate(entry.endDate) : "";
  const detail = event ? entry.location : entry.byline;
  const hasStart = start || (event && entry.time);
  const hasEnd = end || (event && entry.endTime);
  const period = (hasStart || hasEnd) && (
    <>
      {start && <time dateTime={entry.date}>{start}</time>}
      {event && entry.time && <span> {entry.time} Uhr</span>}
      {hasEnd && (hasStart ? " – " : "Bis ")}
      {end && <time dateTime={entry.endDate}>{end}</time>}
      {event && entry.endTime && <span> {entry.endTime} Uhr</span>}
    </>
  );
  if (overview && event) {
    if (!period && !detail && !entry.summary) return null;
    return (
      <>
        <h3>Übersicht</h3>
        {period && (
          <p>
            <strong>Zeitraum:</strong> {period}
          </p>
        )}
        {detail && (
          <p>
            <strong>Ort:</strong> {detail}
          </p>
        )}
        {entry.summary && <p>{entry.summary}</p>}
      </>
    );
  }
  return (
    <>
      {(period || detail) && (
        <div className="rcds-entry-details">
          {period}
          {detail && (
            <span>
              {period && " · "}
              {detail}
            </span>
          )}
        </div>
      )}
      {entry.summary && <p className="rcds-entry-summary">{entry.summary}</p>}
    </>
  );
}

export const pageRoot: RootConfig<PageDetails> = {
  fields: {
    collection: {
      type: "select",
      label: "Seite auflisten unter",
      options: [{ label: "Keine Liste", value: "" }, ...collections],
    },
    summary: { type: "textarea", label: "Kurzbeschreibung" },
    highlights: {
      type: "array",
      label: "Themen für die Übersicht",
      defaultItemProps: { label: "" },
      getItemSummary: (item) => item.label || "Thema",
      arrayFields: { label: { type: "text", label: "Thema" } },
    },
    date: dateField("Datum"),
    byline: { type: "text", label: "Autorin oder Autor" },
    endDate: dateField("Enddatum"),
    time: dateField("Beginn", "time"),
    endTime: dateField("Ende", "time"),
    location: { type: "text", label: "Ort" },
    registration: { type: "select", label: "Anmeldung", options: [] },
    backLink: { type: "select", label: "Zurück zur Übersicht", options: [] },
  },
  defaultProps: { collection: "" },
  resolveFields: ({ props }, { fields, metadata }) => {
    const site = metadata as PageMetadata;
    const event = props?.collection === "events";
    const options = [{ label: "Kein Link", value: "" }, ...site.linkTargets];
    return {
      collection: fields.collection,
      summary: fields.summary,
      ...(props?.collection && {
        ...(props.collection === "topics" && { highlights: fields.highlights }),
        date: fields.date,
        ...(event
          ? {
              endDate: fields.endDate,
              time: fields.time,
              endTime: fields.endTime,
              location: fields.location,
              registration: { type: "select", label: "Anmeldung", options },
            }
          : { byline: fields.byline }),
        backLink: { type: "select", label: "Zurück zur Übersicht", options },
      }),
    };
  },
  render: ({ children, puck, ...entry }) => {
    const site = puck.metadata as PageMetadata;
    const registration =
      entry.collection === "events" &&
      site.linkTargets.find((link) => link.value === entry.registration);
    const back =
      entry.collection &&
      site.linkTargets.find((link) => link.value === entry.backLink);
    return (
      <div
        className="rcds-content"
        style={{ "--rcds-primary": site.primary } as React.CSSProperties}
        onClick={(event) => {
          // Inline links from the rich-text editor also appear in interactive previews.
          if (
            site.context === "admin" &&
            (event.target as Element).closest("a")
          ) {
            event.preventDefault();
          }
        }}
      >
        <EntryDetails
          entry={entry.collection ? entry : { summary: entry.summary }}
        />
        {registration && (
          <a href={site.context === "website" ? registration.value : undefined}>
            Zur Anmeldung
          </a>
        )}
        {children}
        {back && (
          <a href={site.context === "website" ? back.value : undefined}>
            Zurück zur Übersicht
          </a>
        )}
      </div>
    );
  },
};

export type ListProps = {
  heading: string;
  collection: Collection;
  order: "asc" | "desc";
  limit: number;
  empty: string;
  layout?: "rows" | "cards";
};

export const listConfig: ComponentConfig<ListProps> = {
  label: "Liste",
  fields: {
    heading: { type: "text", label: "Überschrift" },
    layout: {
      type: "radio",
      label: "Anordnung",
      options: [
        { label: "Liste", value: "rows" },
        { label: "Karten", value: "cards" },
      ],
    },
    collection: { type: "select", label: "Sammlung", options: collections },
    order: {
      type: "select",
      label: "Reihenfolge",
      options: [
        { label: "Neueste zuerst", value: "desc" },
        { label: "Älteste zuerst", value: "asc" },
      ],
    },
    limit: { type: "number", label: "Anzahl (0 für alle)", min: 0, step: 1 },
    empty: { type: "text", label: "Hinweis bei leerer Liste" },
  },
  defaultProps: {
    heading: "",
    collection: "press",
    order: "desc",
    limit: 0,
    empty: "Aktuell gibt es keine Einträge.",
    layout: "rows",
  },
  render: ({ heading, collection, order, limit, empty, layout, puck }) => {
    const site = puck.metadata as PageMetadata;
    const entries = site.entries.filter(
      (entry) => entry.collection === collection,
    );
    entries.sort((a, b) => {
      const first = a.date || "";
      const second = b.date || "";
      if (!first || !second) return Number(!first) - Number(!second);
      const direction = order === "asc" ? 1 : -1;
      return (
        direction *
        (first.localeCompare(second) ||
          (a.time ?? "").localeCompare(b.time ?? ""))
      );
    });
    const Heading = heading ? "h3" : "h2";
    const cards = layout === "cards";
    const articles = entries
      .slice(0, limit > 0 ? limit : undefined)
      .map((entry) => {
        const href = site.context === "website" ? entry.pathname : undefined;
        const highlights = cards
          ? entry.highlights?.filter(({ label }) => label.trim())
          : undefined;
        return (
          <article key={entry.pathname}>
            <Heading>
              <a href={href}>{entry.title}</a>
            </Heading>
            {highlights?.length ? (
              <>
                <p>
                  <strong>Themen:</strong>
                </p>
                <ul className="rcds-list__highlights">
                  {highlights.map(({ label }, index) => (
                    <li key={index}>{label}</li>
                  ))}
                </ul>
              </>
            ) : (
              <EntryDetails entry={entry} />
            )}
            {cards && (
              <a
                className="rcds-list__more"
                href={href}
                aria-label={`${entry.title}: weiterlesen`}
              >
                weiterlesen …
              </a>
            )}
          </article>
        );
      });
    return (
      <section
        className={`rcds-block rcds-list${cards ? " rcds-list--cards" : ""}`}
      >
        {heading && <h2>{heading}</h2>}
        {!entries.length && <p>{empty}</p>}
        {cards ? <div className="rcds-list__grid">{articles}</div> : articles}
      </section>
    );
  },
};
