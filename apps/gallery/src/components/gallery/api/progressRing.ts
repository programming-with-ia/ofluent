import type * as ProgressRingUI from "@ofluent/ui/progress-ring";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const progressRingApi = {
  baseUiUrl: "https://base-ui.com/react/components/progress",
  components: [
    defineApiComponent<ComponentProps<typeof ProgressRingUI.ProgressRing>>({
      componentName: "ProgressRing",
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
          name: "active",
          type: "boolean",
          description:
            "When false, hides the ring and removes it from the accessibility tree while preserving layout.",
          defaultValue: "true",
        },
      ],
    }),
  ],
} satisfies ApiReference;
