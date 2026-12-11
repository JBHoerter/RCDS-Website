import type { Config, Data } from "@puckeditor/core";
import { TextBlock, type TextBlockProps } from "./text-block";

type DemoComponents = {
  TextBlock: TextBlockProps;
};

export type DemoPageData = Data<DemoComponents>;

export const puckConfig: Config<DemoComponents> = {
  components: {
    TextBlock: {
      label: "Textblock",
      fields: {
        heading: { type: "text", label: "Überschrift" },
        text: { type: "textarea", label: "Text" },
      },
      defaultProps: {
        heading: "Beispielüberschrift",
        text: "Ein kurzer Beispieltext.",
      },
      render: TextBlock,
    },
  },
};
