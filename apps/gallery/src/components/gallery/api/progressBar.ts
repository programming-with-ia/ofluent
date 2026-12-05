import type * as ProgressBarUI from "@ofluent/ui/progress-bar";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const progressBarApi = {
  baseUiUrl: "https://base-ui.com/react/components/progress",
  components: [
    defineApiComponent<ComponentProps<typeof ProgressBarUI.ProgressBar>>({
      componentName: "ProgressBar",
      baseUiUrl: "https://base-ui.com/react/components/progress#root",
      props: [
        {
          name: "label",
          type: "string",
          description: "Accessible name for the operation.",
          required: true,
        },
        {
          name: "value",
          type: "number | null",
          description:
            "Progress value, or null for an indeterminate animation.",
          defaultValue: "null",
        },
        {
          name: "min",
          type: "number",
          description: "Lower bound of the progress range.",
          defaultValue: "0",
        },
        {
          name: "max",
          type: "number",
          description: "Upper bound of the progress range.",
          defaultValue: "100",
        },
        {
          name: "state",
          type: '"normal" | "paused" | "error"',
          description:
            "Controls status color and whether the indeterminate animation runs.",
          defaultValue: '"normal"',
        },
      ],
    }),
  ],
} satisfies ApiReference;
