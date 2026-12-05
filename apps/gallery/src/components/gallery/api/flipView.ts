import type * as FlipViewUI from "@ofluent/ui/flip-view";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const flipViewApi = {
  components: [
    defineApiComponent<ComponentProps<typeof FlipViewUI.FlipView>>({
      componentName: "FlipView",
      description:
        "Powered by Embla Carousel. opts, plugins, and setApi expose the underlying carousel API.",
      props: [
        {
          name: "children",
          type: "ReactNode",
          description: "Slides, usually FlipViewItem elements.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          description: "Controls the slide axis and arrow keys.",
          defaultValue: '"horizontal"',
        },
        {
          name: "selectedIndex",
          type: "number",
          description: "Controlled zero-based slide index.",
        },
        {
          name: "defaultSelectedIndex",
          type: "number",
          description: "Initial zero-based slide index.",
          defaultValue: "0",
        },
        {
          name: "onSelectedIndexChange",
          type: "(index: number) => void",
          description: "Runs when the selected slide changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "loop",
          type: "boolean",
          description: "Enables wrapping between the first and last slide.",
          defaultValue: "opts.loop ?? false",
        },
        {
          name: "opts",
          type: "FlipViewOptions",
          description:
            "Embla options. The wrapper manages axis, direction, and initial selection.",
        },
        {
          name: "plugins",
          type: "FlipViewPlugins",
          description: "Embla plugins passed to the carousel.",
        },
        {
          name: "setApi",
          type: "(api: FlipViewApi) => void",
          description:
            "Receives the Embla instance for advanced carousel controls.",
        },
        {
          name: "previousLabel",
          type: "string",
          description: "Accessible name for the previous button.",
          defaultValue: '"Previous item"',
        },
        {
          name: "nextLabel",
          type: "string",
          description: "Accessible name for the next button.",
          defaultValue: '"Next item"',
        },
      ],
    }),
    defineApiComponent<ComponentProps<typeof FlipViewUI.FlipViewItem>>({
      componentName: "FlipViewItem",
      props: [
        {
          name: "label",
          type: "string",
          description: "Accessible slide label read by FlipView.",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "Image or custom slide content.",
        },
      ],
    }),
  ],
} satisfies ApiReference;
