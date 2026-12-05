"use client";
import { Slider } from "@ofluent/ui/slider";

export default function Demo({ disabled = false }: { disabled?: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <Slider
        label="Font weight"
        showLabel
        showValue
        className="w-80 max-w-full"
        defaultValue={400}
        min={100}
        max={900}
        step={100}
        largeStep={200}
        marks={[100, 200, 300, 400, 500, 600, 700, 800, 900]}
        disabled={disabled}
      />
    </div>
  );
}
