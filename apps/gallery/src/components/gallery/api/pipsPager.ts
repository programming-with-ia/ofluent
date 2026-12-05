import type * as PipsPagerUI from "@ofluent/ui/pips-pager";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const pipsPagerApi = {
  components: [
    defineApiComponent<ComponentProps<typeof PipsPagerUI.PipsPager>>({
      componentName: "PipsPager",
      props: [
        {
          name: "numberOfPages",
          type: "number",
          description:
            "Total page count. Minus one grows an open-ended set of known pages.",
          defaultValue: "-1",
        },
        {
          name: "maxVisiblePips",
          type: "number",
          description: "Maximum number of visible page indicators.",
          defaultValue: "5",
        },
        {
          name: "selectedPageIndex",
          type: "number",
          description: "Controlled zero-based page index.",
        },
        {
          name: "defaultSelectedPageIndex",
          type: "number",
          description: "Initial zero-based page index.",
          defaultValue: "0",
        },
        {
          name: "onSelectedPageIndexChange",
          type: "(index: number) => void",
          description: "Runs when the selected page changes.",
        },
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          description: "Direction of the indicators and keyboard navigation.",
          defaultValue: '"horizontal"',
        },
        {
          name: "previousButtonVisibility",
          type: '"visible" | "visibleOnPointerOver" | "collapsed"',
          description: "Controls visibility of the previous button.",
          defaultValue: '"collapsed"',
        },
        {
          name: "nextButtonVisibility",
          type: '"visible" | "visibleOnPointerOver" | "collapsed"',
          description: "Controls visibility of the next button.",
          defaultValue: '"collapsed"',
        },
        {
          name: "wrapMode",
          type: '"none" | "wrap"',
          description:
            "Wraps between the first and last page when a finite count is known.",
          defaultValue: '"none"',
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "previousLabel",
          type: "string",
          description: "Accessible name for the previous button.",
          defaultValue: '"Previous page"',
        },
        {
          name: "nextLabel",
          type: "string",
          description: "Accessible name for the next button.",
          defaultValue: '"Next page"',
        },
        {
          name: "getPageLabel",
          type: "(index: number) => string",
          description: "Accessible name for each indicator.",
          defaultValue: 'index => "Page " + (index + 1)',
        },
      ],
    }),
  ],
} satisfies ApiReference;
