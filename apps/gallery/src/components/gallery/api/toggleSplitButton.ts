import type * as ToggleSplitButtonUI from "@ofluent/ui/toggle-split-button";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const toggleSplitButtonApi = {
  baseUiUrl: "https://base-ui.com/react/components/toggle",
  components: [
    defineApiComponent<
      ComponentProps<typeof ToggleSplitButtonUI.ToggleSplitButton>
    >({
      componentName: "ToggleSplitButton",
      description:
        "Inherited Toggle props apply to the main action. The arrow controls a separate menu.",
      props: [
        {
          name: "actions",
          type: "SplitButtonAction[]",
          description:
            "Menu actions with label, onClick, optional icon, and disabled state.",
          required: true,
        },
        {
          name: "pressed",
          type: "boolean",
          description: "Controls whether the button is pressed.",
        },
        {
          name: "defaultPressed",
          type: "boolean",
          description: "Initial pressed state when uncontrolled.",
          defaultValue: "false",
        },
        {
          name: "onPressedChange",
          type: "(pressed, eventDetails) => void",
          description: "Runs when the pressed state changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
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
          description: "Accessible name for the independent menu trigger.",
          defaultValue: '"More options"',
        },
      ],
    }),
  ],
} satisfies ApiReference;
