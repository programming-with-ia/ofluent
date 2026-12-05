import type * as SplitButtonUI from "@ofluent/ui/split-button";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const splitButtonApi = {
  baseUiUrl: "https://base-ui.com/react/components/button",
  components: [
    defineApiComponent<ComponentProps<typeof SplitButtonUI.SplitButton>>({
      componentName: "SplitButton",
      description:
        "Inherited Button props apply to the main action. The arrow controls a separate menu.",
      props: [
        {
          name: "actions",
          type: "SplitButtonAction[]",
          description:
            "Menu actions with label, onClick, optional icon, and disabled state.",
          required: true,
        },
        {
          name: "onClick",
          type: "MouseEventHandler",
          description: "Runs the main action independently of the menu.",
        },
        {
          name: "variant",
          type: '"default" | "secondary" | "primary" | "subtle" | "ghost" | "link" | "hyperlink" | "outline" | "shine" | "destructive"',
          description: "Appearance applied to both halves.",
          defaultValue: '"secondary"',
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg" | "icon"',
          description: "Controls button padding and dimensions.",
          defaultValue: '"default"',
        },
        {
          name: "menuLabel",
          type: "string",
          description: "Accessible name for the menu trigger.",
          defaultValue: '"More actions"',
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
  ],
} satisfies ApiReference;
