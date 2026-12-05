"use client";
import { ProgressBar } from "@ofluent/ui/progress-bar";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  {
    type: "radio",
    key: "state",
    label: "Progress state",
    options: [
      { value: "normal", label: "Running" },
      { value: "paused", label: "Paused" },
      { value: "error", label: "Error" },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="min-h-[150px]">
        <ProgressBar
          label="Indeterminate progress example"
          state={options.state}
          className="mt-2.5 ml-2.5 w-[130px]"
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </div>
  );
}
