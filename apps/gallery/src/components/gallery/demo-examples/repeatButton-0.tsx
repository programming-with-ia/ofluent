"use client";

import { RepeatButton } from "@ofluent/ui/repeat-button";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "disabled", label: "Disable control", value: false },
] as const satisfies AutoSidebarFields[];

export default function RepeatButtonExample() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [count, setCount] = useState(0);
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <div className="flex flex-col items-start gap-4">
          <p className="text-sm">
            Hold the button, Space, or Enter to add repeatedly.
          </p>
          <div className="flex items-center gap-4">
            <RepeatButton
              disabled={options.disabled}
              onRepeat={() => setCount((value) => value + 1)}
            >
              Add one
            </RepeatButton>
            <output aria-label="Count" className="text-sm tabular-nums">
              {count}
            </output>
          </div>
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
