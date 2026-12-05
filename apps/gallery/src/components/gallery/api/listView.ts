import type * as CollectionUI from "@ofluent/ui/collection";
import type * as ListViewUI from "@ofluent/ui/list-view";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const listViewApi = {
  components: [
    defineApiComponent<ComponentProps<typeof ListViewUI.ListView>>({
      componentName: "ListView",
      props: [
        {
          name: "items",
          type: "T[]",
          description: "Items to render.",
          required: true,
        },
        {
          name: "renderItem",
          type: "(item: T) => ReactNode",
          description: "Renders each item.",
          required: true,
        },
        {
          name: "getKey",
          type: "(item: T) => string",
          description: "Stable unique key for each item.",
          required: true,
        },
        {
          name: "label",
          type: "string",
          description: "Accessible name for the listbox.",
          required: true,
        },
        {
          name: "multiple",
          type: "boolean",
          description: "Chooses auto selection by default when true.",
          defaultValue: "false",
        },
        {
          name: "selectionMode",
          type: '"auto" | "multi" | "single"',
          description:
            "Auto supports modifier-assisted selection. Multi toggles each clicked item. Single keeps one selection.",
          defaultValue: 'multiple ? "auto" : "single"',
        },
        {
          name: "smoothScrolling",
          type: "boolean",
          description:
            "Animates scrolling when keyboard navigation moves an item into view.",
          defaultValue: "false",
        },
        {
          name: "onSelectionChange",
          type: "(keys: string[]) => void",
          description: "Receives selected item keys.",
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
