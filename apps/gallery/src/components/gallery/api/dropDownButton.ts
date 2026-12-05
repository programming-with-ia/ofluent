import type * as DropdownMenuUI from "@ofluent/ui/dropdown-menu";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const dropDownButtonApi = {
  baseUiUrl: "https://base-ui.com/react/components/menu",
  components: [
    defineApiComponent<ComponentProps<typeof DropdownMenuUI.DropdownMenu>>({
      componentName: "DropdownMenu",
      baseUiUrl: "https://base-ui.com/react/components/menu#root",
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
    defineApiComponent<
      ComponentProps<typeof DropdownMenuUI.DropdownMenuTrigger>
    >({
      componentName: "DropdownMenuTrigger",
      baseUiUrl: "https://base-ui.com/react/components/menu#trigger",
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
    defineApiComponent<
      ComponentProps<typeof DropdownMenuUI.DropdownMenuContent>
    >({
      componentName: "DropdownMenuContent",
      baseUiUrl: "https://base-ui.com/react/components/menu#popup",
      props: [
        {
          name: "align",
          type: '"start" | "center" | "end"',
          description:
            "Aligns the menu to its trigger. The menu uses a four-pixel side offset.",
          defaultValue: '"start"',
        },
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DropdownMenuUI.DropdownMenuItem>>({
      componentName: "DropdownMenuItem",
      baseUiUrl: "https://base-ui.com/react/components/menu#item",
      props: [
        {
          name: "onClick",
          type: "MouseEventHandler",
          description: "Runs when the menu item is activated.",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          description: "Closes the menu after activation.",
          defaultValue: "true",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "render",
          type: "ReactElement | (props, state) => ReactElement",
          description:
            "Replaces the default element while preserving Base UI behavior. Forward the supplied props and ref.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DropdownMenuUI.DropdownMenuGroup>>(
      {
        componentName: "DropdownMenuGroup",
        baseUiUrl: "https://base-ui.com/react/components/menu#group",
        props: [
          {
            name: "className",
            type: "string",
            description:
              "Adds classes to this part and overrides its default Tailwind styles.",
          },
        ],
      },
    ),
    defineApiComponent<ComponentProps<typeof DropdownMenuUI.DropdownMenuLabel>>(
      {
        componentName: "DropdownMenuLabel",
        baseUiUrl: "https://base-ui.com/react/components/menu#group-label",
        props: [
          {
            name: "className",
            type: "string",
            description:
              "Adds classes to this part and overrides its default Tailwind styles.",
          },
        ],
      },
    ),
    defineApiComponent<
      ComponentProps<typeof DropdownMenuUI.DropdownMenuSeparator>
    >({
      componentName: "DropdownMenuSeparator",
      baseUiUrl: "https://base-ui.com/react/components/menu#separator",
      props: [],
    }),
    defineApiComponent<
      ComponentProps<typeof DropdownMenuUI.DropdownMenuShortcut>
    >({
      componentName: "DropdownMenuShortcut",
      baseUiUrl: null,
      props: [
        {
          name: "children",
          type: "ReactNode",
          description:
            "Displays shortcut text aligned to the end. Register the shortcut separately.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof DropdownMenuUI.DropdownMenuSub>>({
      componentName: "DropdownMenuSub",
      baseUiUrl: "https://base-ui.com/react/components/menu#submenu-root",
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
    defineApiComponent<
      ComponentProps<typeof DropdownMenuUI.DropdownMenuSubTrigger>
    >({
      componentName: "DropdownMenuSubTrigger",
      baseUiUrl: "https://base-ui.com/react/components/menu#submenu-trigger",
      props: [
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<
      ComponentProps<typeof DropdownMenuUI.DropdownMenuSubContent>
    >({
      componentName: "DropdownMenuSubContent",
      baseUiUrl: "https://base-ui.com/react/components/menu#popup",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description:
            "Nested menu items. Placement is fixed to the right, aligned to the start, with a four-pixel offset.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
