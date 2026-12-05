"use client";
import { ProgressRing } from "@ofluent/ui/progress-ring";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "active", label: "Progress Options", value: true },
  {
    type: "select",
    key: "background",
    label: "Background color",
    options: [
      { value: "transparent", label: "Transparent" },
      { value: "lightgray", label: "LightGray" },
    ],
    defaultValue: null,
    placeholder: "Pick a color",
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="min-h-[150px]">
        <ProgressRing
          label="Indeterminate progress example"
          active={options.active}
          className="mt-2.5 ml-2.5 size-[60px] rounded-full"
          style={{ backgroundColor: options.background ?? "transparent" }}
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered[0]}
        <span className="text-sm">
          {options.active ? "Working" : "Do work"}
        </span>
        {rendered[1]}
      </Showcase.PreviewPanel>
    </div>
  );
}
