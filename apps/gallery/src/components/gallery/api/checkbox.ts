import type * as CheckboxUI from "@ofluent/ui/checkbox";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const checkboxApi = {
  baseUiUrl: "https://base-ui.com/react/components/checkbox",
  components: [
    defineApiComponent<ComponentProps<typeof CheckboxUI.Checkbox>>({
      componentName: "Checkbox",
      baseUiUrl: "https://base-ui.com/react/components/checkbox#root",
      props: [
        {
          name: "label",
          type: "ReactNode",
          description: "Renders a clickable label beside the checkbox.",
        },
        {
          name: "checked",
          type: "boolean",
          description: "Controls the checked state.",
        },
        {
          name: "defaultChecked",
          type: "boolean",
          description: "Initial checked state when uncontrolled.",
          defaultValue: "false",
        },
        {
          name: "onCheckedChange",
          type: "(checked, eventDetails) => void",
          description: "Runs when the checked state changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "indeterminate",
          type: "boolean",
          description: "Shows the mixed state for a partially selected group.",
          defaultValue: "false",
        },
      ],
    }),
  ],
} satisfies ApiReference;
