"use client";
import { Slider } from "@ofluent/ui/slider";

export default function Demo({ disabled = false }: { disabled?: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <Slider
        label="Range"
        thumbLabels={["Minimum value", "Maximum value"]}
        defaultValue={[25, 45]}
        disabled={disabled}
      />
    </div>
  );
}
