import type * as PopoverUI from "@ofluent/ui/popover";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const popoverApi = {
  baseUiUrl: "https://base-ui.com/react/components/popover",
  components: [
    defineApiComponent<ComponentProps<typeof PopoverUI.Popover>>({
      componentName: "Popover",
      baseUiUrl: "https://base-ui.com/react/components/popover#root",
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
    defineApiComponent<ComponentProps<typeof PopoverUI.PopoverTrigger>>({
      componentName: "PopoverTrigger",
      baseUiUrl: "https://base-ui.com/react/components/popover#trigger",
      props: [
        {
          name: "render",
          type: "ReactElement | (props, state) => ReactElement",
          description:
            "Replaces the default element while preserving Base UI behavior. Forward the supplied props and ref.",
        },
        {
          name: "openOnHover",
          type: "boolean",
          description: "Also opens the popover when hovered.",
          defaultValue: "false",
        },
        {
          name: "delay",
          type: "number",
          description: "Delay in milliseconds before opening on hover.",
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
    defineApiComponent<ComponentProps<typeof PopoverUI.PopoverContent>>({
      componentName: "PopoverContent",
      baseUiUrl: "https://base-ui.com/react/components/popover#popup",
      description:
        "Creates its own portal and positioner, with an eight-pixel side offset.",
      props: [
        {
          name: "positionerProps",
          type: 'Omit<Popover.Positioner.Props, "children">',
          description:
            "Configures anchoring, collision handling, alignment, and offsets. Values override the wrapper defaults.",
        },
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof PopoverUI.PopoverTitle>>({
      componentName: "PopoverTitle",
      baseUiUrl: "https://base-ui.com/react/components/popover#title",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof PopoverUI.PopoverDescription>>({
      componentName: "PopoverDescription",
      baseUiUrl: "https://base-ui.com/react/components/popover#description",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof PopoverUI.PopoverClose>>({
      componentName: "PopoverClose",
      baseUiUrl: "https://base-ui.com/react/components/popover#close",
      props: [
        {
          name: "render",
          type: "ReactElement | (props, state) => ReactElement",
          description:
            "Replaces the default element while preserving Base UI behavior. Forward the supplied props and ref.",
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
