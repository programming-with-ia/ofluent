import type * as RepeatButtonUI from "@ofluent/ui/repeat-button";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const repeatButtonApi = {
  baseUiUrl: "https://base-ui.com/react/components/button",
  components: [
    defineApiComponent<ComponentProps<typeof RepeatButtonUI.RepeatButton>>({
      componentName: "RepeatButton",
      props: [
        {
          name: "onRepeat",
          type: "(event: Event) => void | boolean",
          description:
            "Runs once on press, then repeatedly while held. Return false to stop.",
          required: true,
        },
        {
          name: "delay",
          type: "number",
          description:
            "Milliseconds to wait after the initial press before repeating.",
          defaultValue: "400",
        },
        {
          name: "interval",
          type: "number",
          description: "Milliseconds between repeated actions.",
          defaultValue: "60",
        },
        {
          name: "variant",
          type: '"default" | "secondary" | "primary" | "subtle" | "ghost" | "link" | "hyperlink" | "outline" | "shine" | "destructive"',
          description: "Uses the shared Button appearance.",
          defaultValue: '"default"',
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg" | "icon"',
          description: "Controls button padding and dimensions.",
          defaultValue: '"default"',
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
