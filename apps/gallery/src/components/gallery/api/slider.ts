import type * as SliderUI from "@ofluent/ui/slider";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const sliderApi = {
  baseUiUrl: "https://base-ui.com/react/components/slider",
  components: [
    defineApiComponent<ComponentProps<typeof SliderUI.Slider>>({
      componentName: "Slider",
      baseUiUrl: "https://base-ui.com/react/components/slider#root",
      props: [
        {
          name: "label",
          type: "string",
          description: "Accessible name for the slider or its thumbs.",
          required: true,
        },
        {
          name: "value",
          type: "number | readonly number[]",
          description:
            "Controlled single value or ordered values for multiple thumbs.",
        },
        {
          name: "defaultValue",
          type: "number | readonly number[]",
          description: "Initial value or range when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs while the value changes.",
        },
        {
          name: "onValueCommitted",
          type: "(value, eventDetails) => void",
          description:
            "Runs when a pointer or keyboard interaction commits the value.",
        },
        {
          name: "min",
          type: "number",
          description: "Lower bound.",
          defaultValue: "0",
        },
        {
          name: "max",
          type: "number",
          description: "Upper bound.",
          defaultValue: "100",
        },
        {
          name: "step",
          type: "number",
          description: "Distance between selectable values.",
          defaultValue: "1",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          description: "Controls layout and keyboard direction.",
          defaultValue: '"horizontal"',
        },
        {
          name: "thumbLabels",
          type: "readonly string[]",
          description: "Accessible names for individual range thumbs.",
        },
        {
          name: "marks",
          type: "readonly number[]",
          description:
            "Draws marks and numeric labels inside the allowed range.",
          defaultValue: "[]",
        },
        {
          name: "showLabel",
          type: "boolean",
          description: "Shows the label above the track.",
          defaultValue: "false",
        },
        {
          name: "showValue",
          type: "boolean",
          description: "Shows the current value above the track.",
          defaultValue: "false",
        },
        {
          name: "getAriaValueText",
          type: "(formattedValue, value, index) => string",
          description: "Supplies a spoken value for each thumb.",
        },
        {
          name: "showValueTooltip",
          type: "boolean",
          description: "Shows the value on hover, focus, and drag.",
          defaultValue: "true",
        },
        {
          name: "tooltipSide",
          type: '"top" | "bottom" | "left" | "right"',
          description: "Preferred side of the value tooltip.",
          defaultValue: 'horizontal: "top"; vertical: "left"',
        },
        {
          name: "tooltipDelay",
          type: "number",
          description:
            "Hover delay in milliseconds before showing the value tooltip.",
          defaultValue: "300",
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
