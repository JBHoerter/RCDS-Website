import type { ComponentConfig, Fields } from "@puckeditor/core";
import type { CSSProperties } from "react";
import type { pageMetadataForSite } from "../puck-config";
import "./link-cards.css";

type PageMetadata = ReturnType<typeof pageMetadataForSite>;

const newCard = {
  title: "Neue Linkkarte",
  description: "",
  image: "",
  alt: "",
  action: "Auswählen",
  href: "/",
};

export type LinkCardsProps = {
  cards: (typeof newCard)[];
};

function fields(metadata?: PageMetadata): Fields<LinkCardsProps> {
  return {
    cards: {
      type: "array",
      label: "Karten",
      min: 1,
      defaultItemProps: newCard,
      getItemSummary: (card) => card.title || "Linkkarte",
      arrayFields: {
        title: { type: "text", label: "Titel" },
        href: {
          type: "select",
          label: "Ziel",
          options: metadata?.linkTargets ?? [],
        },
        image: {
          type: "select",
          label: "Bild",
          options: [
            { label: "Ohne Bild", value: "" },
            ...(metadata?.images ?? []).map(({ label, src }) => ({
              label,
              value: src,
            })),
          ],
        },
        alt: { type: "text", label: "Alternativtext für das Bild" },
        description: { type: "textarea", label: "Beschreibung (optional)" },
        action: { type: "text", label: "Linktext" },
      },
    },
  };
}

export const linkCardsConfig: ComponentConfig<LinkCardsProps> = {
  label: "Linkkarten",
  defaultProps: { cards: [newCard] },
  fields: fields(),
  resolveFields: (_, { metadata }) => fields(metadata as PageMetadata),
  render: ({ cards, puck }) => {
    const { primary, linkTargets, images, context } =
      puck.metadata as PageMetadata;
    return (
      <div
        className="rcds-link-cards"
        style={{ "--rcds-primary": primary } as CSSProperties}
      >
        {cards.map((card, index) => {
          const target = linkTargets.find(({ value }) => value === card.href);
          const image = images.find(({ src }) => src === card.image);
          if (!target && !puck.isEditing) return null;

          return (
            <a
              key={index}
              className="rcds-link-card"
              href={context === "website" ? target?.value : undefined}
            >
              {image && <img src={image.src} alt={card.alt} loading="lazy" />}
              <div className="rcds-link-card__body">
                <h2>{card.title.trim() || target?.label || "Linkkarte"}</h2>
                {card.description && <p>{card.description}</p>}
                <span>{target ? card.action : "Bitte Ziel auswählen"}</span>
              </div>
            </a>
          );
        })}
      </div>
    );
  },
};
