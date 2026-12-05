import type * as TooltipUI from "@ofluent/ui/tooltip";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const toolTipApi = {
  baseUiUrl: "https://base-ui.com/react/components/tooltip",
  components: [
    defineApiComponent<ComponentProps<typeof TooltipUI.TooltipProvider>>({
      componentName: "TooltipProvider",
      baseUiUrl: "https://base-ui.com/react/components/tooltip#provider",
      props: [
        {
          name: "delay",
          type: "number",
          description:
            "Shared hover delay in milliseconds. Keyboard focus opens immediately.",
          defaultValue: "300",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TooltipUI.Tooltip>>({
      componentName: "Tooltip",
      baseUiUrl: "https://base-ui.com/react/components/tooltip#root",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controls whether the surface is open.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Initial open state when uncontrolled.",
          defaultValue: "false",
        },
        {
          name: "onOpenChange",
          type: "(open, eventDetails) => void",
          description:
            "Runs when the open state changes. Base UI event details can cancel the change.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TooltipUI.TooltipTrigger>>({
      componentName: "TooltipTrigger",
      baseUiUrl: "https://base-ui.com/react/components/tooltip#trigger",
      props: [
        {
          name: "render",
          type: "ReactElement | (props, state) => ReactElement",
          description:
            "Replaces the default element while preserving Base UI behavior. Forward the supplied props and ref.",
        },
        {
          name: "delay",
          type: "number",
          description: "Overrides the provider hover delay for this trigger.",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          description: "Dismisses the tooltip when the trigger is clicked.",
          defaultValue: "true",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TooltipUI.TooltipContent>>({
      componentName: "TooltipContent",
      baseUiUrl: "https://base-ui.com/react/components/tooltip#popup",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          description: "Preferred side of the trigger.",
          defaultValue: '"top"',
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          description: "Alignment relative to the trigger.",
          defaultValue: '"center"',
        },
        {
          name: "sideOffset",
          type: "number",
          description: "Distance from the trigger in pixels.",
          defaultValue: "8",
        },
        {
          name: "positionerProps",
          type: 'Omit<Tooltip.Positioner.Props, "children">',
          description:
            "Configures anchoring, collision handling, alignment, and offsets. Values override the wrapper defaults.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
