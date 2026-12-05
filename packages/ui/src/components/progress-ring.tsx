"use client";

import { Progress } from "@base-ui/react/progress";
import { type ProgressProps, progressRange } from "../lib/progress";
import { cn, orUndefined } from "../lib/utils";

export type ProgressRingProps = ProgressProps & { active?: boolean };

export function ProgressRing({
  label,
  value = null,
  min = 0,
  max = 100,
  active = true,
  className,
  ...props
}: ProgressRingProps) {
  const range = progressRange(value, min, max);
  return (
    <Progress.Root
      {...props}
      min={range.min}
      max={range.max}
      value={range.value}
      aria-label={label}
      aria-hidden={orUndefined(!active)}
      data-slot="progress-ring"
      data-active={orUndefined(active)}
      className={cn(
        "size-8 shrink-0 text-primary data-[active=false]:invisible",
        className,
      )}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="block size-full overflow-visible"
      >
        <g
          className={
            range.value === null && active ? "fluent-progress-ring-rotate" : ""
          }
          style={{ transformOrigin: "8px 8px" }}
        >
          <circle
            data-slot="progress-arc"
            cx="8"
            cy="8"
            r="7"
            pathLength="100"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            transform="rotate(-90 8 8)"
            className={
              range.value === null
                ? active
                  ? "fluent-progress-ring-arc"
                  : ""
                : "transition-[stroke-dasharray] duration-200"
            }
            strokeDasharray={`${range.value === null ? 25 : range.percent} 100`}
            opacity={range.value === 0 ? 0 : 1}
          />
        </g>
      </svg>
    </Progress.Root>
  );
}
