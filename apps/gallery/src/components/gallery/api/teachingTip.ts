import type * as TeachingTipUI from "@ofluent/ui/teaching-tip";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const teachingTipApi = {
  baseUiUrl: "https://base-ui.com/react/components/popover",
  components: [
    defineApiComponent<ComponentProps<typeof TeachingTipUI.TeachingTip>>({
      componentName: "TeachingTip",
      baseUiUrl: "https://base-ui.com/react/components/popover#root",
      description: "Always non-modal. The wrapper fixes modal to false.",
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
        {
          name: "lightDismiss",
          type: "boolean",
          description:
            "Allows outside presses and focus leaving the tip to dismiss it. Escape and explicit close actions always dismiss.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TeachingTipUI.TeachingTipTrigger>>(
      {
        componentName: "TeachingTipTrigger",
        baseUiUrl: "https://base-ui.com/react/components/popover#trigger",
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
      },
    ),
    defineApiComponent<ComponentProps<typeof TeachingTipUI.TeachingTipContent>>(
      {
        componentName: "TeachingTipContent",
        baseUiUrl: "https://base-ui.com/react/components/popover#popup",
        props: [
          {
            name: "title",
            type: "ReactNode",
            description: "Heading and accessible name of the tip.",
            required: true,
          },
          {
            name: "description",
            type: "ReactNode",
            description: "Supporting text below the heading.",
          },
          {
            name: "icon",
            type: "ReactNode",
            description: "Icon beside the heading.",
          },
          {
            name: "hero",
            type: "ReactNode",
            description: "Media shown above the main content.",
          },
          {
            name: "action",
            type: "ReactNode",
            description: "Primary action displayed in the footer.",
          },
          {
            name: "closeText",
            type: "string",
            description: "Adds a labeled close action in the footer.",
          },
          {
            name: "closeLabel",
            type: "string",
            description: "Accessible name of the icon close button.",
            defaultValue: '"Close teaching tip"',
          },
          {
            name: "showPointer",
            type: "boolean",
            description: "Shows the pointer toward the anchor.",
            defaultValue: "true",
          },
          {
            name: "side",
            type: 'Popover.Positioner.Props["side"]',
            description: "Preferred side of the anchor.",
            defaultValue: '"top"',
          },
          {
            name: "align",
            type: '"start" | "center" | "end"',
            description: "Alignment relative to the anchor.",
            defaultValue: '"center"',
          },
          {
            name: "sideOffset",
            type: "number",
            description: "Distance from the anchor in pixels.",
            defaultValue: "12",
          },
          {
            name: "positionerProps",
            type: 'Omit<Popover.Positioner.Props, "children">',
            description:
              "Configures anchoring, collision handling, alignment, and offsets. Values override the wrapper defaults.",
          },
        ],
      },
    ),
    defineApiComponent<ComponentProps<typeof TeachingTipUI.TeachingTipClose>>({
      componentName: "TeachingTipClose",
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
