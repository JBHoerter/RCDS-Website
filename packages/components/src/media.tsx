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

const newImage = { src: "", alt: "", caption: "" };
export type ImagesProps = {
  layout: "grid" | "strip";
  enlarge: boolean;
  images: (typeof newImage)[];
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
      },
    },
    layout: {
      type: "radio",
      label: "Anordnung",
      options: [
        { label: "Raster", value: "grid" },
        { label: "Fotostreifen", value: "strip" },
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
        {images.map(({ src, alt, caption }, index) => {
          const image = metadata.images.find((item) => item.src === src);
          if (!image)
            return puck.isEditing ? (
              <p key={index}>Bitte Bild auswählen</p>
            ) : null;
          const photo = <img src={image.src} alt={alt} loading="lazy" />;
          return (
            <figure key={index}>
              {enlarge && metadata.context === "website" ? (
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

const newDownload = { src: "", label: "" };
export type DownloadsProps = { heading: string; files: (typeof newDownload)[] };

function downloadFields(metadata?: PageMetadata): Fields<DownloadsProps> {
  return {
    heading: { type: "text", label: "Überschrift" },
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
      },
    },
  };
}

export const downloadsConfig: ComponentConfig<DownloadsProps> = {
  label: "Downloads",
  fields: downloadFields(),
  resolveFields: (_, { metadata }) => downloadFields(metadata as PageMetadata),
  defaultProps: { heading: "Downloads", files: [newDownload] },
  render: ({ heading, files, puck }) => {
    const metadata = puck.metadata as PageMetadata;
    return (
      <section className="rcds-block rcds-downloads">
        {heading && <h2>{heading}</h2>}
        <ul>
          {files.map(({ src, label }, index) => {
            const file = metadata.files.find((item) => item.src === src);
            if (!file)
              return puck.isEditing ? (
                <li key={index}>Bitte Datei auswählen</li>
              ) : null;
            const format = file.src.split(".").pop()?.toUpperCase();
            return (
              <li key={index}>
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
