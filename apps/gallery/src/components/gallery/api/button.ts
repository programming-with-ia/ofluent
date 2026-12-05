import type * as ButtonUI from "@ofluent/ui/button";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const buttonApi = {
  baseUiUrl: "https://base-ui.com/react/components/button",
  components: [
    defineApiComponent<ComponentProps<typeof ButtonUI.Button>>({
      componentName: "Button",
      props: [
        {
          name: "variant",
          type: '"default" | "secondary" | "primary" | "subtle" | "ghost" | "link" | "hyperlink" | "outline" | "shine" | "destructive"',
          description:
            "Chooses the Fluent button appearance. Default and primary both use the accent color.",
          defaultValue: '"default"',
        },
        {
          name: "size",
          type: '"sm" | "default" | "lg" | "icon"',
          description: "Controls button padding and dimensions.",
          defaultValue: '"default"',
        },
        {
          name: "extraVariants",
          type: '"default" | "pill"',
          description:
            "Applies an additional shape treatment. Pill removes the border and rounds the ends.",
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
  ],
} satisfies ApiReference;
