import type * as DialogUI from "@ofluent/ui/dialog";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const dialogApi = {
  baseUiUrl: "https://base-ui.com/react/components/dialog",
  components: [
    defineApiComponent<ComponentProps<typeof DialogUI.Dialog>>({
      componentName: "Dialog",
      baseUiUrl: "https://base-ui.com/react/components/dialog#root",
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
          name: "modal",
          type: 'boolean | "trap-focus"',
          description:
            "Controls focus trapping and whether outside content is inert.",
          defaultValue: "true",
        },
        {
          name: "disablePointerDismissal",
          type: "boolean",
          description: "Prevents dismissal by pressing outside the dialog.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogTrigger>>({
      componentName: "DialogTrigger",
      baseUiUrl: "https://base-ui.com/react/components/dialog#trigger",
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
    defineApiComponent<ComponentProps<typeof DialogUI.DialogContent>>({
      componentName: "DialogContent",
      baseUiUrl: "https://base-ui.com/react/components/dialog#popup",
      props: [
        {
          name: "initialFocus",
          type: "boolean | RefObject | (interactionType) => HTMLElement | void",
          description:
            "Chooses the initial focus target. Use false to suppress automatic focus.",
        },
        {
          name: "finalFocus",
          type: "boolean | RefObject | (interactionType) => HTMLElement | void",
          description: "Chooses where focus returns when the dialog closes.",
        },
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogTitle>>({
      componentName: "DialogTitle",
      baseUiUrl: "https://base-ui.com/react/components/dialog#title",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogDescription>>({
      componentName: "DialogDescription",
      baseUiUrl: "https://base-ui.com/react/components/dialog#description",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogTitleBar>>({
      componentName: "DialogTitleBar",
      baseUiUrl: null,
      description:
        "A custom title bar. Use DialogTitle to provide the accessible dialog name.",
      props: [
        {
          name: "title",
          type: "ReactNode",
          description: "Text or content shown in the title bar.",
          required: true,
        },
        {
          name: "icon",
          type: "ReactNode",
          description: "Icon before the title.",
        },
        {
          name: "closable",
          type: "boolean",
          description: "Shows the title bar close button.",
          defaultValue: "true",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogBody>>({
      componentName: "DialogBody",
      baseUiUrl: null,
      description: "A padded content container.",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogHeader>>({
      componentName: "DialogHeader",
      baseUiUrl: null,
      description: "Groups the dialog heading and description.",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogFooter>>({
      componentName: "DialogFooter",
      baseUiUrl: null,
      props: [
        {
          name: "stretch",
          type: "boolean",
          description: "Makes footer actions share the available width.",
          defaultValue: "true",
        },
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogClose>>({
      componentName: "DialogClose",
      baseUiUrl: "https://base-ui.com/react/components/dialog#close",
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
    defineApiComponent<ComponentProps<typeof DialogUI.DialogPortal>>({
      componentName: "DialogPortal",
      baseUiUrl: "https://base-ui.com/react/components/dialog#portal",
      props: [
        {
          name: "container",
          type: "HTMLElement | ShadowRoot | RefObject",
          description:
            "Chooses the portal destination instead of the document body.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DialogUI.DialogOverlay>>({
      componentName: "DialogOverlay",
      baseUiUrl: "https://base-ui.com/react/components/dialog#backdrop",
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
