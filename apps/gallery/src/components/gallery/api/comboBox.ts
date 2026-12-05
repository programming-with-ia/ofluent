import type * as ComboboxUI from "@ofluent/ui/combobox";
import type * as SelectUI from "@ofluent/ui/select";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const comboBoxApi = {
  baseUiUrl: "https://base-ui.com/react/components/select",
  components: [
    defineApiComponent<ComponentProps<typeof ComboboxUI.ComboBox>>({
      componentName: "ComboBox",
      baseUiUrl: "https://base-ui.com/react/components/select#root",
      props: [
        {
          name: "options",
          type: "SelectOption[]",
          description:
            "Options with value, label, and optional disabled fields.",
          required: true,
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when no option is selected.",
          defaultValue: '"Choose an option"',
        },
        {
          name: "value",
          type: "string | null",
          description: "Controls the selected option.",
        },
        {
          name: "defaultValue",
          type: "string | null",
          description: "Initial selected option when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the selected option changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "aria-label",
          type: "string",
          description:
            "Names the trigger when there is no visible associated label.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof SelectUI.Select>>({
      componentName: "Select",
      baseUiUrl: "https://base-ui.com/react/components/select#root",
      props: [
        {
          name: "options",
          type: "SelectOption[]",
          description:
            "Options with value, label, and optional disabled fields.",
          required: true,
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when no option is selected.",
          defaultValue: '"Choose an option"',
        },
        {
          name: "value",
          type: "string | null",
          description: "Controls the selected option.",
        },
        {
          name: "defaultValue",
          type: "string | null",
          description: "Initial selected option when uncontrolled.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the selected option changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "aria-label",
          type: "string",
          description:
            "Names the trigger when there is no visible associated label.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof SelectUI.SelectItem>>({
      componentName: "SelectItem",
      baseUiUrl: "https://base-ui.com/react/components/select#item",
      props: [
        {
          name: "value",
          type: "unknown",
          description: "Value represented by this option.",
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
    defineApiComponent<ComponentProps<typeof SelectUI.SelectContent>>({
      componentName: "SelectContent",
      baseUiUrl: "https://base-ui.com/react/components/select#popup",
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
