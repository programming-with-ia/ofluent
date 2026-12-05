import type * as SpinBoxUI from "@ofluent/ui/spin-box";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const spinBoxApi = {
  baseUiUrl: "https://base-ui.com/react/components/number-field",
  components: [
    defineApiComponent<ComponentProps<typeof SpinBoxUI.SpinBox>>({
      componentName: "SpinBox",
      baseUiUrl: "https://base-ui.com/react/components/number-field#root",
      props: [
        {
          name: "label",
          type: "string",
          description: "Accessible name for the number input.",
          required: true,
        },
        {
          name: "variant",
          type: '"inline" | "compact" | "stacked"',
          description: "Places steppers inline, in a flyout, or stacked.",
          defaultValue: '"inline"',
        },
        {
          name: "value",
          type: "number | null",
          description:
            "Controls the numeric value. Null represents an empty input.",
        },
        {
          name: "defaultValue",
          type: "number | null",
          description: "Initial numeric value when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the numeric value changes.",
        },
        {
          name: "min",
          type: "number",
          description: "Smallest allowed value.",
        },
        {
          name: "max",
          type: "number",
          description: "Largest allowed value.",
        },
        {
          name: "step",
          type: 'number | "any"',
          description: "Amount added or removed by each step.",
          defaultValue: "1",
        },
        {
          name: "format",
          type: "Intl.NumberFormatOptions",
          description: "Formats decimals, units, percentages, or currency.",
        },
        {
          name: "locale",
          type: "Intl.LocalesArgument",
          description: "Locale used to parse and format the number.",
        },
        {
          name: "readOnly",
          type: "boolean",
          description: "Allows focus while preventing edits.",
          defaultValue: "false",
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
