import type * as SwitchUI from "@ofluent/ui/switch";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const switchApi = {
  baseUiUrl: "https://base-ui.com/react/components/switch",
  components: [
    defineApiComponent<ComponentProps<typeof SwitchUI.Switch>>({
      componentName: "Switch",
      baseUiUrl: "https://base-ui.com/react/components/switch#root",
      props: [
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
      ],
    }),
  ],
} satisfies ApiReference;
