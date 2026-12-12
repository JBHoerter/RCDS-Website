import type { ComponentConfig, Fields, RichText } from "@puckeditor/core";
import { imageField } from "./media";
import type { PageMetadata } from "./puck-config";
import { richTextField } from "./text-block";

type Profile = {
  personId: string;
  name?: string;
  image?: string;
  chapter?: string;
  email?: string;
  role: string;
  term?: string;
  biography?: RichText;
};

export type PeopleProps = {
  heading: string;
  layout: "rows" | "cards" | "profile" | "board";
  people: Profile[];
};

const newPerson: Profile = {
  personId: "",
  name: "",
  role: "",
  chapter: "",
  image: "",
  email: "",
  term: "",
  biography: "",
};

function peopleFields(metadata?: PageMetadata): Fields<PeopleProps> {
  return {
    heading: { type: "text", label: "Überschrift" },
    layout: {
      type: "select",
      label: "Darstellung",
      options: [
        { label: "Kompakte Liste", value: "rows" },
        { label: "Karten", value: "cards" },
        { label: "Vorstand in zwei Spalten", value: "board" },
        { label: "Ausführliches Profil", value: "profile" },
      ],
    },
    people: {
      type: "array",
      label: "Personen",
      min: 1,
      defaultItemProps: newPerson,
      getItemSummary: (item) =>
        item.name ||
        metadata?.people.find((p) => p.id === item.personId)?.name ||
        "Neue Person",
      arrayFields: {
        personId: {
          type: "select",
          label: "Person aus dem Verzeichnis",
          options: [
            { label: "Eigene Angaben", value: "" },
            ...(metadata?.people ?? []).map(({ id, name }) => ({
              label: name,
              value: id,
            })),
          ],
        },
        role: { type: "text", label: "Funktion" },
        term: { type: "text", label: "Amtszeit oder Listenplatz" },
        name: {
          type: "text",
          label: "Name",
          placeholder: "Aus dem Verzeichnis übernehmen",
        },
        chapter: {
          type: "text",
          label: "Hochschulgruppe",
          placeholder: "Aus dem Verzeichnis übernehmen",
        },
        email: {
          type: "text",
          label: "E-Mail",
          placeholder: "Aus dem Verzeichnis übernehmen",
        },
        image: imageField(metadata, "Standardbild der Person"),
        biography: { ...richTextField, label: "Biografie" },
      },
    },
  };
}

export const peopleConfig: ComponentConfig<PeopleProps> = {
  label: "Personen",
  fields: peopleFields(),
  resolveFields: (_, { metadata }) => peopleFields(metadata as PageMetadata),
  defaultProps: { heading: "Unser Team", layout: "cards", people: [newPerson] },
  render: ({ heading, layout, people, puck }) => {
    const metadata = puck.metadata as PageMetadata;
    const Heading = heading ? "h3" : "h2";
    return (
      <section className="rcds-block">
        {heading && <h2>{heading}</h2>}
        <div className={`rcds-people rcds-people--${layout}`}>
          {people.map((item, index) => {
            const person = metadata.people.find((p) => p.id === item.personId);
            const name = item.name?.trim() || person?.name;
            if (!name && !puck.isEditing) return null;
            const image = metadata.images.find(
              (image) => image.src === (item.image || person?.image),
            );
            const email = item.email?.trim() || person?.email;
            const title = (
              <Heading>
                {name || "Bitte Person auswählen oder Namen eintragen"}
              </Heading>
            );
            const details = [
              item.role,
              item.chapter || person?.chapter,
              item.term,
            ]
              .filter(Boolean)
              .join(" · ");
            return (
              <article key={index}>
                {layout === "board" && title}
                {image && <img src={image.src} loading="lazy" alt="" />}
                <div>
                  {layout !== "board" && title}
                  {details && (
                    <p>
                      {layout === "board" && item.role && (
                        <strong>Funktion: </strong>
                      )}
                      {details}
                    </p>
                  )}
                  {layout === "board" && item.biography}
                  {email && (
                    <a
                      href={
                        metadata.context === "website"
                          ? `mailto:${email}`
                          : undefined
                      }
                    >
                      {email}
                    </a>
                  )}
                  {layout !== "board" && item.biography}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  },
};
