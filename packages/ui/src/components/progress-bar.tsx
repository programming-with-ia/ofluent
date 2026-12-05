"use client";

import { Progress } from "@base-ui/react/progress";
import { type ProgressProps, progressRange } from "../lib/progress";
import { clsxLite, cn } from "../lib/utils";

export type ProgressBarProps = ProgressProps & {
  state?: "normal" | "paused" | "error";
};

export function ProgressBar({
  label,
  value = null,
  min = 0,
  max = 100,
  state = "normal",
  className,
  ...props
}: ProgressBarProps) {
  const range = progressRange(value, min, max);
  return (
    <Progress.Root
      {...props}
      min={range.min}
      max={range.max}
      value={range.value}
      aria-label={label}
      data-slot="progress-bar"
      data-state={state}
      className={cn(
        "fluent-progress-bar relative h-[3px] w-56 overflow-hidden rounded-full text-primary",
        className,
      )}
    >
      <Progress.Track
        data-slot="progress-track"
        className={clsxLite(
          "absolute inset-x-0 top-px h-px rounded-full bg-foreground/45",
          range.value === null && state === "normal" && "invisible",
        )}
      />
      {range.value === null && state === "normal" ? (
        <div aria-hidden="true" className="absolute inset-0">
          <span
            data-slot="progress-segment"
            className="fluent-progress-segment absolute inset-y-0 left-0 w-2/5 rounded-full bg-current"
          />
          <span
            data-slot="progress-segment"
            className="fluent-progress-segment-secondary absolute inset-y-0 left-0 w-3/5 rounded-full bg-current"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          data-slot="progress-indicator"
          className="h-full rounded-full bg-current transition-[width] duration-200"
          style={{ width: `${range.value === null ? 60 : range.percent}%` }}
        />
      )}
    </Progress.Root>
  );
}
