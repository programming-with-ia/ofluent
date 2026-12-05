import type * as InfoBadgeUI from "@ofluent/ui/info-badge";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const infoBadgeApi = {
  components: [
    defineApiComponent<ComponentProps<typeof InfoBadgeUI.InfoBadge>>({
      componentName: "InfoBadge",
      props: [
        {
          name: "value",
          type: "number",
          description:
            "A finite nonnegative number shows a numeric badge, rounded down. It takes precedence over icon.",
        },
        {
          name: "icon",
          type: "ReactNode",
          description:
            "Icon to show when there is no valid numeric value. Omit both for a dot.",
        },
        {
          name: "severity",
          type: '"attention" | "informational" | "success" | "warning" | "error"',
          description: "Controls badge colors.",
          defaultValue: '"attention"',
        },
        {
          name: "label",
          type: "string",
          description:
            "Accessible name. Unnamed badges are hidden from assistive technology.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
