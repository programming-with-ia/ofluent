import type * as TabsUI from "@ofluent/ui/tabs";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const tabsApi = {
  baseUiUrl: "https://base-ui.com/react/components/tabs",
  components: [
    defineApiComponent<ComponentProps<typeof TabsUI.Tabs>>({
      componentName: "Tabs",
      baseUiUrl: "https://base-ui.com/react/components/tabs#root",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Controls the active tab.",
        },
        {
          name: "defaultValue",
          type: "unknown",
          description: "Initial active tab when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the active tab changes.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          description: "Controls keyboard navigation direction.",
          defaultValue: '"horizontal"',
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.TabsList>>({
      componentName: "TabsList",
      baseUiUrl: "https://base-ui.com/react/components/tabs#list",
      props: [
        {
          name: "activateOnFocus",
          type: "boolean",
          description: "Selects tabs as keyboard focus moves between them.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.TabsTrigger>>({
      componentName: "TabsTrigger",
      baseUiUrl: "https://base-ui.com/react/components/tabs#tab",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Matches the associated panel.",
          required: true,
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.TabsContent>>({
      componentName: "TabsContent",
      baseUiUrl: "https://base-ui.com/react/components/tabs#panel",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Matches the trigger for this panel.",
          required: true,
        },
        {
          name: "keepMounted",
          type: "boolean",
          description: "Keeps inactive content in the DOM.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.Pivot.TabsList>>({
      componentName: "Pivot.TabsList",
      baseUiUrl: "https://base-ui.com/react/components/tabs#list",
      props: [
        {
          name: "animated",
          type: "boolean",
          description:
            "Animates the underline between tabs. Reduced motion disables the animation.",
          defaultValue: "true",
        },
        {
          name: "activateOnFocus",
          type: "boolean",
          description: "Selects tabs as keyboard focus moves.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.Pivot.TabsTrigger>>({
      componentName: "Pivot.TabsTrigger",
      baseUiUrl: "https://base-ui.com/react/components/tabs#tab",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Matches the associated panel.",
          required: true,
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.Segmented.TabsList>>({
      componentName: "Segmented.TabsList",
      baseUiUrl: "https://base-ui.com/react/components/tabs#list",
      props: [
        {
          name: "activateOnFocus",
          type: "boolean",
          description: "Selects tabs as keyboard focus moves.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.Segmented.TabsTrigger>>({
      componentName: "Segmented.TabsTrigger",
      baseUiUrl: "https://base-ui.com/react/components/tabs#tab",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Matches the associated panel.",
          required: true,
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.Toggle.TabsList>>({
      componentName: "Toggle.TabsList",
      baseUiUrl: "https://base-ui.com/react/components/tabs#list",
      props: [
        {
          name: "activateOnFocus",
          type: "boolean",
          description: "Selects tabs as keyboard focus moves.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TabsUI.Toggle.TabsTrigger>>({
      componentName: "Toggle.TabsTrigger",
      baseUiUrl: "https://base-ui.com/react/components/tabs#tab",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Matches the associated panel.",
          required: true,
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
