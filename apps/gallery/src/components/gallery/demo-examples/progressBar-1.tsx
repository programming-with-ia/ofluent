"use client";
import { ProgressBar } from "@ofluent/ui/progress-bar";
import { SpinBox } from "@ofluent/ui/spin-box";
import { useState } from "react";

export default function Demo() {
  const [value, setValue] = useState(0);
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <ProgressBar
          label="Determinate progress example"
          value={value}
          className="w-[130px]"
        />
        <div className="flex items-center gap-2.5">
          <span className="text-sm">Progress</span>
          <SpinBox
            label="Progress"
            min={0}
            max={100}
            value={value}
            onValueChange={(value) => setValue(value ?? 0)}
            className="w-40"
          />
        </div>
      </div>
    </div>
  );
}
