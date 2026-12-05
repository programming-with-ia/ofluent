import type { Progress } from "@base-ui/react/progress";

export type ProgressProps = Omit<
  Progress.Root.Props,
  "className" | "value" | "children"
> & {
  className?: string;
  label: string;
  /** null (the default) shows indeterminate progress. */
  value?: number | null;
};

export function progressRange(value: number | null, min: number, max: number) {
  const start = Number.isFinite(min) ? min : 0;
  const end = Number.isFinite(max) && max > start ? max : start + 100;
  const current =
    value === null || !Number.isFinite(value)
      ? null
      : Math.min(end, Math.max(start, value));
  return {
    min: start,
    max: end,
    value: current,
    percent: current === null ? 0 : ((current - start) / (end - start)) * 100,
  };
}
