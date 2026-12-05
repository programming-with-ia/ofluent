import type * as RadioGroupUI from "@ofluent/ui/radio-group";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const radioApi = {
  baseUiUrl: "https://base-ui.com/react/components/radio-group",
  components: [
    defineApiComponent<ComponentProps<typeof RadioGroupUI.RadioGroup>>({
      componentName: "RadioGroup",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Controls the selected radio value.",
        },
        {
          name: "defaultValue",
          type: "unknown",
          description: "Initial selected radio value.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when selection changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof RadioGroupUI.RadioGroupItem>>({
      componentName: "RadioGroupItem",
      baseUiUrl: "https://base-ui.com/react/components/radio-group#item",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Value selected by this radio.",
          required: true,
        },
        {
          name: "size",
          type: '"sm" | "md" | "lg"',
          description: "Controls the indicator size.",
          defaultValue: '"md"',
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof RadioGroupUI.RadioItem>>({
      componentName: "RadioItem",
      baseUiUrl: "https://base-ui.com/react/components/radio-group#item",
      props: [
        {
          name: "label",
          type: "ReactNode",
          description: "Clickable text beside the indicator.",
          required: true,
        },
        {
          name: "value",
          type: "unknown",
          description: "Value selected by this radio.",
          required: true,
        },
        {
          name: "size",
          type: '"sm" | "md" | "lg"',
          description: "Controls the indicator size.",
          defaultValue: '"md"',
        },
        {
          name: "controlClassName",
          type: "string",
          description:
            "Overrides classes on the indicator. className styles the label.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof RadioGroupUI.RadioGroupItemPlus>>({
      componentName: "RadioGroupItemPlus",
      baseUiUrl: "https://base-ui.com/react/components/radio-group#item",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Value selected by the contained radio.",
          required: true,
        },
        {
          name: "indicatorProps",
          type: 'Omit<RadioGroupItemProps, "value">',
          description:
            "Configures the contained radio, including size, disabled state, and indicator styles.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "Content used as the clickable label.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
