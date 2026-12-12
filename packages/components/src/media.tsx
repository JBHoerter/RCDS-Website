import type { ComponentConfig, Fields, SelectField } from "@puckeditor/core";
import type { PageMetadata } from "./puck-config";

export function imageField(
  metadata?: PageMetadata,
  placeholder = "Ohne Bild",
): SelectField {
  return {
    type: "select",
    label: "Bild",
    options: [
      { label: placeholder, value: "" },
      ...(metadata?.images ?? []).map(({ label, src }) => ({
        label,
        value: src,
      })),
    ],
  };
}

export function illustrationField(label: string, metadata?: PageMetadata) {
  return {
    type: "object",
    label,
    objectFields: {
      src: imageField(metadata),
      alt: { type: "text", label: "Alternativtext" },
    },
  } as const;
}

const newImage = { src: "", alt: "", caption: "" };
export type ImagesProps = {
  layout: "grid" | "strip" | "posters";
  enlarge: boolean;
  images: (typeof newImage & { href?: string })[];
};

function imageFields(metadata?: PageMetadata): Fields<ImagesProps> {
  return {
    images: {
      type: "array",
      label: "Bilder",
      min: 1,
      defaultItemProps: newImage,
      getItemSummary: (item) =>
        item.caption ||
        metadata?.images.find((image) => image.src === item.src)?.label ||
        "Bild auswählen",
      arrayFields: {
        src: imageField(metadata, "Bild auswählen"),
        alt: { type: "text", label: "Alternativtext" },
        caption: { type: "textarea", label: "Bildunterschrift" },
        href: {
          type: "select",
          label: "Link statt Vergrößerung (optional)",
          options: [
            { label: "Kein Link", value: "" },
            ...(metadata?.linkTargets ?? []),
          ],
        },
      },
    },
    layout: {
      type: "radio",
      label: "Anordnung",
      options: [
        { label: "Raster", value: "grid" },
        { label: "Fotostreifen", value: "strip" },
        { label: "Plakate in Originalproportionen", value: "posters" },
      ],
    },
    enlarge: {
      type: "radio",
      label: "Vergrößern erlauben",
      options: [
        { label: "Ja", value: true },
        { label: "Nein", value: false },
      ],
    },
  };
}

export const imagesConfig: ComponentConfig<ImagesProps> = {
  label: "Bilder",
  fields: imageFields(),
  resolveFields: (_, { metadata }) => imageFields(metadata as PageMetadata),
  defaultProps: { images: [newImage], layout: "grid", enlarge: true },
  render: ({ images, layout, enlarge, puck }) => {
    const metadata = puck.metadata as PageMetadata;
    return (
      <div
        className={`rcds-block rcds-images rcds-images--${layout}`}
        tabIndex={layout === "strip" && images.length > 1 ? 0 : undefined}
      >
        {images.map(({ src, alt, caption, href }, index) => {
          const image = metadata.images.find((item) => item.src === src);
          if (!image)
            return puck.isEditing ? (
              <p key={index}>Bitte Bild auswählen</p>
            ) : null;
          const photo = <img src={image.src} alt={alt} loading="lazy" />;
          const target = metadata.linkTargets.find(
            (link) => link.value === href,
          );
          return (
            <figure key={index}>
              {target && metadata.context === "website" ? (
                <a href={target.value} aria-label={alt || target.label}>
                  {photo}
                </a>
              ) : enlarge && metadata.context === "website" ? (
                <a
                  href={image.src}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${alt || caption || image.label} vergrößern (neuer Tab)`}
                >
                  {photo}
                </a>
              ) : (
                photo
              )}
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          );
        })}
      </div>
    );
  },
};

type Download = { src: string; label: string; title?: string };
const newDownload: Download = { src: "", label: "" };
export type DownloadsProps = {
  heading: string;
  files: Download[];
  layout?: "stacked" | "columns";
};

function downloadFields(metadata?: PageMetadata): Fields<DownloadsProps> {
  return {
    heading: { type: "text", label: "Überschrift" },
    layout: {
      type: "radio",
      label: "Anordnung",
      options: [
        { label: "Untereinander", value: "stacked" },
        { label: "Nebeneinander", value: "columns" },
      ],
    },
    files: {
      type: "array",
      label: "Dateien",
      min: 1,
      defaultItemProps: newDownload,
      getItemSummary: (item) =>
        item.label ||
        metadata?.files.find((file) => file.src === item.src)?.label ||
        "Datei auswählen",
      arrayFields: {
        src: {
          type: "select",
          label: "Datei",
          options: [
            { label: "Datei auswählen", value: "" },
            ...(metadata?.files ?? []).map(({ label, src }) => ({
              label,
              value: src,
            })),
          ],
        },
        label: { type: "text", label: "Eigene Beschriftung (optional)" },
        title: { type: "text", label: "Titel über dem Link (optional)" },
      },
    },
  };
}

export const downloadsConfig: ComponentConfig<DownloadsProps> = {
  label: "Downloads",
  fields: downloadFields(),
  resolveFields: (_, { metadata }) => downloadFields(metadata as PageMetadata),
  defaultProps: {
    heading: "Downloads",
    files: [newDownload],
    layout: "stacked",
  },
  render: ({ heading, files, layout, puck }) => {
    const metadata = puck.metadata as PageMetadata;
    return (
      <section
        className={`rcds-block rcds-downloads${layout === "columns" ? " rcds-downloads--columns" : ""}`}
      >
        {heading && <h2>{heading}</h2>}
        <ul>
          {files.map(({ src, label, title }, index) => {
            const file = metadata.files.find((item) => item.src === src);
            if (!file)
              return puck.isEditing ? (
                <li key={index}>Bitte Datei auswählen</li>
              ) : null;
            const format = file.src.split(".").pop()?.toUpperCase();
            return (
              <li key={index}>
                {title && (heading ? <h3>{title}</h3> : <h2>{title}</h2>)}
                <a
                  href={metadata.context === "website" ? file.src : undefined}
                  download
                >
                  {label.trim() || file.label}{" "}
                  <small>
                    ({format}
                    {file.bytes !== undefined &&
                      `, ${Math.ceil(file.bytes / 1024)} KB`}
                    )
                  </small>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    );
  },
};
