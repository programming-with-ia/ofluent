import type * as ScrollAreaUI from "@ofluent/ui/scroll-area";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const scrollbarApi = {
  baseUiUrl: "https://base-ui.com/react/components/scroll-area",
  components: [
    defineApiComponent<ComponentProps<typeof ScrollAreaUI.ScrollArea>>({
      componentName: "ScrollArea",
      baseUiUrl: "https://base-ui.com/react/components/scroll-area#root",
      props: [
        {
          name: "viewportClassName",
          type: "string",
          description:
            "Overrides classes on the scrollable viewport instead of the root.",
        },
        {
          name: "viewportProps",
          type: 'Omit<ScrollArea.Viewport.Props, "children" | "className" | "ref">',
          description:
            "Configures viewport events, attributes, and scroll behavior.",
        },
        {
          name: "dir",
          type: '"ltr" | "rtl" | "auto"',
          description:
            "Overrides inherited direction for the viewport and both scrollbars.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
