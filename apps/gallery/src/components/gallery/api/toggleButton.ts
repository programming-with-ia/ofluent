import type * as ToggleUI from "@ofluent/ui/toggle";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const toggleButtonApi = {
  baseUiUrl: "https://base-ui.com/react/components/toggle",
  components: [
    defineApiComponent<ComponentProps<typeof ToggleUI.Toggle>>({
      componentName: "Toggle",
      props: [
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
      ],
    }),
  ],
} satisfies ApiReference;
