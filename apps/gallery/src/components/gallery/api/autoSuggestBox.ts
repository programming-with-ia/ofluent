import type * as EditableComboboxUI from "@ofluent/ui/editable-combobox";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const autoSuggestBoxApi = {
  baseUiUrl: "https://base-ui.com/react/components/combobox",
  components: [
    defineApiComponent<
      ComponentProps<typeof EditableComboboxUI.EditableComboBox>
    >({
      componentName: "EditableComboBox",
      baseUiUrl: "https://base-ui.com/react/components/combobox#root",
      props: [
        {
          name: "items",
          type: "string[]",
          description: "Suggestions to filter and display.",
          required: true,
        },
        {
          name: "aria-label",
          type: "string",
          description: "Accessible name for the editable input.",
          required: true,
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when the input is empty.",
          defaultValue: '"Select or search…"',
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
          name: "inputValue",
          type: "string",
          description: "Controls the text used to filter the suggestions.",
        },
        {
          name: "onInputValueChange",
          type: "(inputValue, eventDetails) => void",
          description: "Runs when the search text changes.",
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
