"use client";
import { SpinBox } from "@ofluent/ui/spin-box";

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
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2 text-sm">
            <span className="block">Integer</span>
            <SpinBox
              label="inline quantity"
              defaultValue={10}
              min={0}
              max={100}
              disabled={options.disabled}
            />
          </div>
          <div className="space-y-2 text-sm">
            <span className="block">Compact decimal</span>
            <SpinBox
              label="compact price"
              variant="compact"
              defaultValue={12.5}
              step={0.25}
              min={0}
              max={100}
              format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              disabled={options.disabled}
            />
          </div>
          <div className="space-y-2 text-sm">
            <span className="block">Integer with stacked buttons</span>
            <SpinBox
              label="stacked quantity"
              variant="stacked"
              defaultValue={10}
              min={0}
              max={100}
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
