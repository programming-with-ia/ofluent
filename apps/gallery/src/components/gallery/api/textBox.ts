import type * as InputUI from "@ofluent/ui/input";
import type * as LineEditUI from "@ofluent/ui/line-edit";
import type * as TextBoxUI from "@ofluent/ui/text-box";
import type * as TextareaUI from "@ofluent/ui/textarea";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const textBoxApi = {
  baseUiUrl: "https://base-ui.com/react/components/input",
  components: [
    defineApiComponent<ComponentProps<typeof LineEditUI.LineEdit>>({
      componentName: "LineEdit",
      props: [
        {
          name: "pClassName",
          type: "string",
          description: "Overrides classes on the outer input wrapper.",
        },
        {
          name: "pStyle",
          type: "CSSProperties",
          description: "Inline styles for the outer wrapper.",
        },
        {
          name: "toolBtns",
          type: "ReactNode",
          description: "Actions rendered at the end of the input.",
        },
        {
          name: "indicatorVisible",
          type: "boolean",
          description: "Shows the wrapper indicator treatment.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when the input is empty.",
          defaultValue: '""',
        },
        {
          name: "value",
          type: "string | number | readonly string[]",
          description: "Controls the input value.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the input text changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof InputUI.Input>>({
      componentName: "Input",
      props: [
        {
          name: "pClassName",
          type: "string",
          description: "Overrides classes on the outer input wrapper.",
        },
        {
          name: "pStyle",
          type: "CSSProperties",
          description: "Inline styles for the outer wrapper.",
        },
        {
          name: "toolBtns",
          type: "ReactNode",
          description: "Actions rendered at the end of the input.",
        },
        {
          name: "indicatorVisible",
          type: "boolean",
          description: "Shows the wrapper indicator treatment.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when the input is empty.",
          defaultValue: '""',
        },
        {
          name: "value",
          type: "string | number | readonly string[]",
          description: "Controls the input value.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the input text changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof LineEditUI.FluentInput>>({
      componentName: "FluentInput",
      props: [
        {
          name: "pClassName",
          type: "string",
          description: "Overrides classes on the outer input wrapper.",
        },
        {
          name: "pStyle",
          type: "CSSProperties",
          description: "Inline styles for the outer wrapper.",
        },
        {
          name: "toolBtns",
          type: "ReactNode",
          description: "Actions rendered at the end of the input.",
          defaultValue: "<ClearBtn />",
        },
        {
          name: "indicatorVisible",
          type: "boolean",
          description: "Shows the wrapper indicator treatment.",
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when the input is empty.",
          defaultValue: '""',
        },
        {
          name: "value",
          type: "string | number | readonly string[]",
          description: "Controls the input value.",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "Runs when the input text changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof LineEditUI.InputWrapper>>({
      componentName: "InputWrapper",
      baseUiUrl: null,
      props: [
        {
          name: "className",
          type: "string",
          description:
            "Adds classes to this part and overrides its default Tailwind styles.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof LineEditUI.InputButton>>({
      componentName: "InputButton",
      baseUiUrl: null,
      props: [
        {
          name: "icon",
          type: "ReactNode",
          description: "Content of the input action button.",
          required: true,
        },
        {
          name: "visibility",
          type: '"only-empty" | "only-text" | "only-focus"',
          description: "Restricts visibility according to the input state.",
        },
        {
          name: "type",
          type: '"button" | "submit" | "reset"',
          description: "Native button type.",
          defaultValue: '"button"',
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof LineEditUI.ClearBtn>>({
      componentName: "ClearBtn",
      baseUiUrl: null,
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Overrides the action icon.",
          defaultValue: "Clear icon",
        },
        {
          name: "onClick",
          type: "MouseEventHandler",
          description:
            "Runs before clearing. Prevent the default event to cancel the clear action.",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof LineEditUI.PasswordViewBtn>>({
      componentName: "PasswordViewBtn",
      baseUiUrl: null,
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Overrides the reveal icon.",
          defaultValue: "View icon",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TextBoxUI.TextBox>>({
      componentName: "TextBox",
      baseUiUrl: null,
      props: [
        {
          name: "label",
          type: "string",
          description: "Visible label associated with the input.",
          required: true,
        },
        {
          name: "placeholder",
          type: "string",
          description: "Text shown when empty.",
        },
        {
          name: "password",
          type: "boolean",
          description:
            "Uses a password input and adds reveal and clear actions.",
          defaultValue: "false",
        },
        {
          name: "clearable",
          type: "boolean",
          description: "Adds a clear action to a normal text input.",
          defaultValue: "false",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof TextareaUI.Textarea>>({
      componentName: "Textarea",
      baseUiUrl: null,
      props: [
        {
          name: "value",
          type: "string | number | readonly string[]",
          description: "Controls the native textarea value.",
        },
        {
          name: "onChange",
          type: "ChangeEventHandler<HTMLTextAreaElement>",
          description: "Runs when textarea text changes.",
        },
        {
          name: "rows",
          type: "number",
          description: "Native initial row count.",
        },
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
