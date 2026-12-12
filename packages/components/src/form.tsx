import type { ComponentConfig, Fields } from "@puckeditor/core";
import { Fragment, useState, type ReactNode } from "react";
import { EntryDetails, type PageDetails } from "./collections";
import { illustrationField } from "./media";
import type { PageMetadata } from "./puck-config";

const presets = [
  { value: "membership", label: "Mitgliedschaft" },
  { value: "supporter", label: "Fördermitgliedschaft" },
  { value: "event", label: "Veranstaltung" },
  { value: "contact", label: "Kontakt" },
] as const;

type Question = {
  label: string;
  type: "text" | "textarea" | "select" | "checkbox";
  required: boolean;
  options: string;
};

export type FormProps = {
  preset: (typeof presets)[number]["value"];
  heading?: string;
  introduction?: string;
  event?: string;
  showEventDetails?: boolean;
  banner?: { src: string; alt: string };
  questions?: Question[];
  nameRequired?: boolean;
  contribution?: string;
  mandateDetails?: string;
  mandate?: string;
  showMandateConsent?: boolean;
  showPreviewNote?: boolean;
  noticeHeading?: string;
  notice?: string;
  submitLabel?: string;
  confirmation?: string;
};

const yesNo = [
  { label: "Ja", value: true },
  { label: "Nein", value: false },
];

function formFields(
  preset: FormProps["preset"],
  metadata?: PageMetadata,
): Fields<FormProps> {
  return {
    preset: { type: "select", label: "Vorlage", options: presets },
    heading: { type: "text", label: "Überschrift (optional)" },
    introduction: { type: "textarea", label: "Einleitung" },
    nameRequired: {
      type: "radio",
      label: "Name als Pflichtfeld",
      options: yesNo,
      visible: preset === "contact",
    },
    contribution: {
      type: "textarea",
      label: "Mitgliedsbeitrag",
      visible: preset === "supporter",
    },
    mandateDetails: {
      type: "textarea",
      label: "Informationen zum Lastschriftmandat",
      visible: preset === "supporter",
    },
    mandate: {
      type: "textarea",
      label: "Text zur SEPA-Einwilligung",
      visible: preset === "supporter",
    },
    showMandateConsent: {
      type: "radio",
      label: "Kontrollkästchen zur SEPA-Einwilligung anzeigen",
      options: yesNo,
      visible: preset === "supporter",
    },
    event: {
      type: "select",
      label: "Veranstaltung",
      visible: preset === "event",
      options: [
        { label: "Termin auswählen", value: "" },
        ...(metadata?.entries ?? [])
          .filter((item) => item.collection === "events")
          .map((item) => ({ label: item.title, value: item.pathname })),
      ],
    },
    showEventDetails: {
      type: "radio",
      label: "Terminübersicht anzeigen",
      options: yesNo,
      visible: preset === "event",
    },
    banner: {
      ...illustrationField("Veranstaltungsbanner", metadata),
      visible: preset === "event",
    },
    questions: {
      type: "array",
      label: "Zusatzfragen",
      visible: preset === "event",
      defaultItemProps: {
        label: "",
        type: "text",
        options: "",
        required: false,
      },
      getItemSummary: (question) => question.label || "Neue Frage",
      arrayFields: {
        label: { type: "text", label: "Frage" },
        type: {
          type: "select",
          label: "Antwort",
          options: [
            { label: "Kurzer Text", value: "text" },
            { label: "Langer Text", value: "textarea" },
            { label: "Auswahl", value: "select" },
            { label: "Kontrollkästchen", value: "checkbox" },
          ],
        },
        options: {
          type: "textarea",
          label: "Bei Auswahl: eine Antwort pro Zeile",
        },
        required: { type: "radio", label: "Pflichtfeld", options: yesNo },
      },
    },
    showPreviewNote: {
      type: "radio",
      label: "Vorschauhinweis anzeigen",
      options: yesNo,
    },
    noticeHeading: { type: "text", label: "Überschrift zum Datenschutz" },
    notice: { type: "textarea", label: "Einwilligung zum Datenschutz" },
    submitLabel: { type: "text", label: "Beschriftung der Schaltfläche" },
    confirmation: { type: "textarea", label: "Bestätigung nach dem Absenden" },
  };
}

type InputSpec = {
  name: string;
  label: string;
  type?: Question["type"] | "tel" | "email" | "date";
  required?: boolean;
  options?: string;
};

type ControlGroup = {
  heading?: string;
  body?: string;
  fields: InputSpec[];
};

function controlGroups(props: FormProps): ControlGroup[] {
  const email = { name: "email", label: "E-Mail", type: "email" } as const;
  const phone = { name: "phone", label: "Telefon", type: "tel" } as const;
  const nameFields = [
    { name: "firstName", label: "Vorname" },
    { name: "lastName", label: "Nachname" },
  ];
  const birthDate = {
    name: "birthDate",
    label: "Geburtsdatum",
    type: "date",
    required: false,
  } as const;
  const note = {
    name: "note",
    label: "Anmerkungen",
    type: "textarea",
    required: false,
  } as const;
  if (props.preset === "contact")
    return [
      {
        fields: [
          { name: "name", label: "Name", required: props.nameRequired ?? true },
          email,
          { name: "message", label: "Nachricht", type: "textarea" },
        ],
      },
    ];
  if (props.preset === "event")
    return [
      {
        fields: [
          { name: "name", label: "Vor- und Nachname" },
          email,
          phone,
          ...(props.questions ?? []).map((question, index) => ({
            ...question,
            name: "question-" + index,
          })),
          note,
        ],
      },
    ];
  if (props.preset === "membership")
    return [
      {
        fields: [
          ...nameFields,
          { name: "street", label: "Straße und Hausnummer" },
          { name: "postalCode", label: "Postleitzahl" },
          { name: "city", label: "Ort" },
          email,
          phone,
          birthDate,
          { name: "university", label: "Hochschule" },
          { name: "subject", label: "Studienfach" },
          note,
        ],
      },
    ];
  return [
    {
      fields: [
        ...nameFields,
        birthDate,
        { name: "street", label: "Straße/Hausnummer" },
        { name: "postalCodeAndCity", label: "PLZ und Ort" },
        { ...email, label: "E-Mail-Adresse" },
        { ...phone, label: "Telefonnummer" },
      ],
    },
    ...(props.contribution
      ? [
          {
            heading: "Mitgliedsbeitrag",
            body: props.contribution,
            fields: [],
          },
        ]
      : []),
    {
      heading: "Lastschriftmandat",
      body: props.mandateDetails,
      fields: [
        { name: "accountHolder", label: "Kontoinhaber" },
        { name: "iban", label: "IBAN" },
        { name: "bic", label: "BIC", required: false },
        ...(props.showMandateConsent !== false
          ? [
              {
                name: "mandate",
                type: "checkbox" as const,
                label:
                  props.mandate || "Ich erteile das SEPA-Lastschriftmandat.",
              },
            ]
          : []),
      ],
    },
    {
      heading: "Freiwillige Angaben",
      fields: [
        { name: "chapter", label: "Deine (ehemalige) RCDS Gruppe" },
        {
          name: "offices",
          label: "Deine (ehemalige) RCDS Ämter",
          required: false,
        },
        { name: "occupation", label: "Beruf", required: false },
        { ...note, label: "Anmerkung zum Antrag" },
      ],
    },
  ];
}

function Control({
  name,
  label,
  type = "text",
  required = true,
  options,
  caption,
}: InputSpec & { caption?: ReactNode }) {
  const attrs = { name, required };
  const labelContent = caption ?? (
    <span>
      {label}
      {required && " *"}
    </span>
  );
  if (type === "checkbox")
    return (
      <label className="rcds-check">
        <input type="checkbox" {...attrs} />
        {labelContent}
      </label>
    );
  return (
    <label>
      {labelContent}
      {type === "textarea" ? (
        <textarea {...attrs} rows={4} />
      ) : type === "select" ? (
        <select {...attrs} defaultValue="">
          <option value="">Bitte auswählen</option>
          {options
            ?.split("\n")
            .map((option) => option.trim())
            .filter(Boolean)
            .map((option, index) => (
              <option key={index}>{option}</option>
            ))}
        </select>
      ) : (
        <input {...attrs} type={type} />
      )}
    </label>
  );
}

const confirmationText = "Vielen Dank für Ihre Nachricht.";
const privacyText =
  "Ich habe die Datenschutzhinweise gelesen und stimme der Verarbeitung meiner Angaben zu.";

// Only the interactive Puck preview handles input. Values stay in the browser's form controls.
export function FormPreview({
  config,
  interactive,
  eventTitle,
  eventDetails,
}: {
  config: FormProps;
  interactive: boolean;
  eventTitle?: string;
  eventDetails?: PageDetails;
}) {
  const [confirmed, setConfirmed] = useState(false);
  const isEvent = config.preset === "event";
  const preset = presets.find((item) => item.value === config.preset);
  const heading =
    config.heading || (eventTitle ? `Anmeldung: ${eventTitle}` : preset?.label);
  const notice = config.notice || privacyText;
  return (
    <section
      className={`rcds-block rcds-form${eventDetails || config.banner ? " rcds-form--event" : ""}`}
    >
      {config.banner && (
        <img src={config.banner.src} alt={config.banner.alt} loading="lazy" />
      )}
      <h2>{heading}</h2>
      {eventDetails && <EntryDetails entry={eventDetails} overview />}
      {eventTitle && !heading?.includes(eventTitle) && (
        <p>
          {eventDetails && <strong>Veranstaltung: </strong>}
          {eventTitle}
        </p>
      )}
      {eventDetails && config.introduction ? (
        <>
          <p>
            <strong>Hinweise zur Anmeldung:</strong>
          </p>
          <ul>
            <li>{config.introduction}</li>
          </ul>
        </>
      ) : (
        config.introduction && <p>{config.introduction}</p>
      )}
      {config.showPreviewNote !== false && (
        <p className="rcds-preview-note">
          Vorschau mit Beispieldaten. Angaben werden weder gespeichert noch
          versendet.
        </p>
      )}
      {isEvent && !eventTitle && <p>Bitte einen Termin auswählen.</p>}
      {confirmed ? (
        <div role="status">
          <p>{config.confirmation || confirmationText}</p>
          <button type="button" onClick={() => setConfirmed(false)}>
            Zurück zum Formular
          </button>
        </div>
      ) : (
        <form
          aria-label={heading}
          method="dialog"
          autoComplete="off"
          onSubmit={(event) => {
            event.preventDefault();
            if (interactive) setConfirmed(true);
          }}
        >
          <fieldset disabled={!interactive || (isEvent && !eventTitle)}>
            <legend>* Pflichtfeld</legend>
            {controlGroups(config).map(({ heading, body, fields }) => (
              <Fragment key={heading ?? "fields"}>
                {heading && <h3>{heading}</h3>}
                {body?.split(/\r?\n\s*\r?\n/).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {fields.map((field) => (
                  <Control key={field.name} {...field} />
                ))}
              </Fragment>
            ))}
            <Control
              name="privacy"
              label={notice}
              caption={
                config.noticeHeading ? (
                  <span>
                    <strong>Pflichtfeld {config.noticeHeading}*</strong>
                    {"\n"}
                    {notice}
                  </span>
                ) : undefined
              }
              type="checkbox"
            />
            <button type="submit">
              {interactive
                ? "Bestätigung testen"
                : config.submitLabel || "Absenden"}
            </button>
          </fieldset>
        </form>
      )}
    </section>
  );
}

export const formConfig: ComponentConfig<FormProps> = {
  label: "Formular",
  fields: formFields("contact"),
  resolveFields: ({ props }, { metadata }) =>
    formFields(props.preset, metadata as PageMetadata),
  defaultProps: {
    preset: "contact",
    heading: "",
    introduction: "",
    nameRequired: true,
    mandate: "",
    showMandateConsent: true,
    event: "",
    showEventDetails: false,
    questions: [
      {
        label: "Status",
        type: "select",
        required: true,
        options: "Mitglied\nInteressent/in",
      },
    ],
    showPreviewNote: true,
    notice: privacyText,
    confirmation: confirmationText,
  },
  render: ({ puck, id, banner, ...config }) => {
    const site = puck.metadata as PageMetadata;
    const event =
      config.preset === "event"
        ? site.entries.find(
            (entry) =>
              entry.collection === "events" && entry.pathname === config.event,
          )
        : undefined;
    const showBanner =
      config.preset === "event" &&
      banner &&
      site.images.some((image) => image.src === banner.src);
    return (
      <FormPreview
        key={id}
        config={{ ...config, banner: showBanner ? banner : undefined }}
        interactive={site.context === "admin" && !puck.isEditing}
        eventTitle={event?.title}
        eventDetails={config.showEventDetails ? event : undefined}
      />
    );
  },
};
