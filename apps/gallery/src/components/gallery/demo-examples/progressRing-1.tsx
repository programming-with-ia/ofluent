"use client";
import { ProgressRing } from "@ofluent/ui/progress-ring";
import { SpinBox } from "@ofluent/ui/spin-box";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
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
  const [value, setValue] = useState(0);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-x-[60px] gap-y-4">
        <ProgressRing
          label="Determinate progress example"
          value={value}
          className="size-[60px] rounded-full"
          style={{ backgroundColor: options.background ?? "transparent" }}
        />
        <div className="space-y-2 text-sm">
          <span className="block">Progress</span>
          <SpinBox
            label="Progress amount"
            min={0}
            max={100}
            value={value}
            onValueChange={(value) => setValue(value ?? 0)}
            className="w-40"
          />
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </div>
  );
}
