import type * as BreadcrumbBarUI from "@ofluent/ui/breadcrumb-bar";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const breadcrumbBarApi = {
  components: [
    defineApiComponent<ComponentProps<typeof BreadcrumbBarUI.BreadcrumbBar>>({
      componentName: "BreadcrumbBar",
      props: [
        {
          name: "items",
          type: "readonly BreadcrumbBarItem[]",
          description:
            "Ordered ancestors and current location. Each item has id, label, optional href, and icon.",
          required: true,
        },
        {
          name: "onItemClick",
          type: "(item, index, event) => void",
          description:
            "Runs for ancestor links or buttons, including overflow items. The current location is not interactive.",
        },
        {
          name: "overflowLabel",
          type: "string",
          description: "Accessible name for the overflow menu trigger.",
          defaultValue: '"Show previous locations"',
        },
        {
          name: "aria-label",
          type: "string",
          description: "Accessible name for the navigation landmark.",
          defaultValue: '"Breadcrumb"',
        },
      ],
    }),
  ],
} satisfies ApiReference;
