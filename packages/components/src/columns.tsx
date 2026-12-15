import type { ComponentConfig, Slot } from "@puckeditor/core";

export type ColumnsProps = { left: Slot; right: Slot };

const column = { type: "slot" as const, allow: ["TextBlock", "Images"] };

export const columnsConfig: ComponentConfig<ColumnsProps> = {
  label: "Zwei Spalten",
  fields: {
    left: { ...column, label: "Linke Spalte" },
    right: { ...column, label: "Rechte Spalte" },
  },
  defaultProps: { left: [], right: [] },
  render: ({ left: Left, right: Right }) => (
    <div className="rcds-block rcds-columns">
      <Left />
      <Right />
    </div>
  ),
};
