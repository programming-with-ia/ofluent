import type * as CollectionUI from "@ofluent/ui/collection";
import type * as TableUI from "@ofluent/ui/table";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const tableApi = {
  components: [
    defineApiComponent<ComponentProps<typeof TableUI.Table>>({
      componentName: "Table",
      props: [
        {
          name: "items",
          type: "T[]",
          description: "Rows with string-valued fields.",
          required: true,
        },
        {
          name: "columns",
          type: "{ key: keyof T; label: string }[]",
          description:
            "Fields and headings to display. Clicking a heading toggles text sorting.",
          required: true,
        },
        {
          name: "caption",
          type: "string",
          description: "Accessible table caption, visually hidden.",
          required: true,
        },
        {
          name: "getKey",
          type: "(item: T) => string",
          description: "Stable unique row key.",
          required: true,
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CollectionUI.List>>({
      componentName: "List",
      props: [
        {
          name: "As",
          type: '"div" | "table"',
          description: "Chooses a listbox container or a table element.",
          defaultValue: '"div"',
        },
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof CollectionUI.ListItem>>({
      componentName: "ListItem",
      props: [
        {
          name: "As",
          type: '"div" | "tr"',
          description: "Chooses a list option or table row.",
          defaultValue: '"div"',
        },
        {
          name: "reg",
          type: 'ReturnType<ReturnType<typeof useList>["regItem"]>',
          description: "Connects this item to the useList selection model.",
          required: true,
        },
      ],
    }),
    defineApiComponent<Parameters<typeof CollectionUI.useList>[0]>({
      componentName: "useList",
      description:
        "Hook options. Returns regItem, forContainer, onSelectionChange, getSelectedValues, and clear.",
      props: [
        {
          name: "maxLength",
          type: "number",
          description: "Number of selectable items.",
          required: true,
        },
        {
          name: "selectionMode",
          type: '"auto" | "multi" | "single"',
          description:
            "Controls modifier-assisted, toggle, or single selection.",
          defaultValue: '"auto"',
        },
        {
          name: "smoothScrolling",
          type: "boolean",
          description: "Animates scrolling to the selection cursor.",
          defaultValue: "false",
        },
      ],
    }),
  ],
} satisfies ApiReference;
