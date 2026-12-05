import type { ComponentProps, ReactNode } from "react";
import { cn } from "../lib/utils";

export type InfoBadgeSeverity =
  | "attention"
  | "informational"
  | "success"
  | "warning"
  | "error";

export type InfoBadgeProps = Omit<ComponentProps<"span">, "children"> & {
  value?: number;
  icon?: ReactNode;
  severity?: InfoBadgeSeverity;
  label?: string;
};

/** Non-interactive notification marker. Name it or describe it on its parent. */
export function InfoBadge({
  value,
  icon,
  severity = "attention",
  label,
  className,
  ...props
}: InfoBadgeProps) {
  const numeric = value !== undefined && Number.isFinite(value) && value >= 0;
  const variant = numeric ? "number" : icon != null ? "icon" : "dot";
  const accessibleLabel = label ?? props["aria-label"];
  const named = Boolean(accessibleLabel || props["aria-labelledby"]);
  return (
    <span
      role="img"
      aria-hidden={named ? undefined : true}
      {...props}
      aria-label={accessibleLabel}
      data-slot="info-badge"
      data-variant={variant}
      data-severity={severity}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full align-middle text-xs leading-none font-semibold tabular-nums",
        variant === "dot" && "size-1",
        variant === "icon" && "size-4",
        variant === "number" && "h-4 min-w-4 px-1",
        severity === "attention" && "bg-primary text-primary-foreground",
        severity === "informational" && "bg-foreground text-background",
        severity === "success" && "bg-success-foreground text-background",
        severity === "warning" && "bg-warning-foreground text-background",
        severity === "error" && "bg-danger-foreground text-background",
        className,
      )}
    >
      {numeric ? (
        <span aria-hidden="true" className="-mt-0.5">
          {Math.floor(value)}
        </span>
      ) : variant === "icon" ? (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center"
        >
          {icon}
        </span>
      ) : null}
    </span>
  );
}
