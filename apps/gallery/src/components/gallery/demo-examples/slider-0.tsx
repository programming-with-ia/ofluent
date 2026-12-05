"use client";
import { Slider } from "@ofluent/ui/slider";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "disabled", label: "Disable control", value: false },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [value, setValue] = useState(50);
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <div className="flex flex-wrap gap-10">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm">Volume: {value}</p>
              <Slider
                label="Volume"
                value={value}
                onValueChange={setValue}
                disabled={options.disabled}
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm">Level (steps of 0.5)</p>
              <Slider
                label="Level"
                tooltipSide="bottom"
                min={0}
                max={10}
                step={0.5}
                defaultValue={5}
                disabled={options.disabled}
              />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm">Brightness</p>
            <Slider
              label="Brightness"
              orientation="vertical"
              defaultValue={60}
              disabled={options.disabled}
            />
          </div>
          <div className="space-y-2">
            <p className="text-sm">Contrast (tooltip on right)</p>
            <Slider
              label="Contrast"
              orientation="vertical"
              tooltipSide="right"
              defaultValue={40}
              disabled={options.disabled}
            />
          </div>
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
