"use client";
import { PipsPager } from "@ofluent/ui/pips-pager";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const visibility = [
  { value: "visible", label: "Visible" },
  { value: "visibleOnPointerOver", label: "VisibleOnPointerOver" },
  { value: "collapsed", label: "Collapsed" },
] as const;
const config = [
  {
    type: "select",
    key: "orientation",
    label: "Orientation",
    options: [
      { value: "horizontal", label: "Horizontal" },
      { value: "vertical", label: "Vertical" },
    ],
  },
  {
    type: "select",
    key: "previous",
    label: "Previous Button Visibility",
    options: visibility,
  },
  {
    type: "select",
    key: "next",
    label: "Next Button Visibility",
    options: visibility,
  },
  {
    type: "select",
    key: "wrap",
    label: "Wrap Mode",
    options: [
      { value: "none", label: "None" },
      { value: "wrap", label: "Wrap" },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain className="flex items-center justify-center min-h-40">
        <PipsPager
          aria-label="Example pages"
          numberOfPages={10}
          orientation={options.orientation}
          previousButtonVisibility={options.previous}
          nextButtonVisibility={options.next}
          wrapMode={options.wrap}
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
