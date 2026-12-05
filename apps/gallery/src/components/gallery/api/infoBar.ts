import type * as InfoBarUI from "@ofluent/ui/info-bar";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const infoBarApi = {
  components: [
    defineApiComponent<ComponentProps<typeof InfoBarUI.InfoBar>>({
      componentName: "InfoBar",
      props: [
        {
          name: "title",
          type: "ReactNode",
          description: "Heading displayed before the message.",
        },
        {
          name: "message",
          type: "ReactNode",
          description: "Status or notification content.",
        },
        {
          name: "severity",
          type: '"informational" | "success" | "warning" | "error"',
          description:
            "Controls the colors and icon. Warning and error use the alert role.",
          defaultValue: '"informational"',
        },
        {
          name: "open",
          type: "boolean",
          description: "Controls visibility.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          description: "Initial visibility when uncontrolled.",
          defaultValue: "true",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Runs when the close action changes visibility.",
        },
        {
          name: "closable",
          type: "boolean",
          description: "Shows the close button.",
          defaultValue: "true",
        },
        {
          name: "iconVisible",
          type: "boolean",
          description: "Shows the severity icon.",
          defaultValue: "true",
        },
        {
          name: "action",
          type: "ReactNode",
          description: "Optional action displayed with the message.",
        },
        {
          name: "closeLabel",
          type: "string",
          description: "Accessible name for the close button.",
          defaultValue: '"Close notification"',
        },
      ],
    }),
  ],
} satisfies ApiReference;
