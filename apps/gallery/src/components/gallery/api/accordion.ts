import type * as AccordionUI from "@ofluent/ui/accordion";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const accordionApi = {
  baseUiUrl: "https://base-ui.com/react/components/accordion",
  components: [
    defineApiComponent<ComponentProps<typeof AccordionUI.Accordion>>({
      componentName: "Accordion",
      baseUiUrl: "https://base-ui.com/react/components/accordion#root",
      props: [
        {
          name: "multiple",
          type: "boolean",
          description: "Allows more than one item to remain expanded.",
          defaultValue: "true",
        },
        {
          name: "value",
          type: "unknown[]",
          description: "Controls the expanded item values.",
        },
        {
          name: "defaultValue",
          type: "unknown[]",
          description: "Initial expanded item values.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when expanded items change.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof AccordionUI.AccordionItem>>({
      componentName: "AccordionItem",
      baseUiUrl: "https://base-ui.com/react/components/accordion#item",
      props: [
        {
          name: "value",
          type: "unknown",
          description:
            "Identifies this item for controlled or default expansion.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof AccordionUI.AccordionTrigger>>({
      componentName: "AccordionTrigger",
      baseUiUrl: "https://base-ui.com/react/components/accordion#trigger",
      props: [
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof AccordionUI.AccordionContent>>({
      componentName: "AccordionContent",
      baseUiUrl: "https://base-ui.com/react/components/accordion#panel",
      props: [
        {
          name: "keepMounted",
          type: "boolean",
          description: "Keeps collapsed content in the DOM.",
          defaultValue: "false",
        },
        {
          name: "className",
          type: "string",
          description: "Overrides the inner padded content container.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
