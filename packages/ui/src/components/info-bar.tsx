"use client";

import { type ComponentProps, type ReactNode, useState } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";
import { Button } from "./button";

export type InfoBarSeverity = "informational" | "success" | "warning" | "error";
export type InfoBarProps = Omit<ComponentProps<"div">, "title"> & {
  title?: ReactNode;
  message?: ReactNode;
  severity?: InfoBarSeverity;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closable?: boolean;
  iconVisible?: boolean;
  action?: ReactNode;
  closeLabel?: string;
};

const icons = {
  informational: "InfoSolid",
  success: "CompletedSolid",
  warning: "WarningSolid",
  error: "StatusErrorFull",
} as const;

/** Inline app messages with optional actions and controlled or local dismissal. */
export function InfoBar({
  title,
  message,
  severity = "informational",
  open,
  defaultOpen = true,
  onOpenChange,
  closable = true,
  iconVisible = true,
  action,
  closeLabel = "Close notification",
  className,
  children,
  ...props
}: InfoBarProps) {
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isOpen = open ?? localOpen;
  if (!isOpen) return null;
  return (
    <div
      role={severity === "error" || severity === "warning" ? "alert" : "status"}
      aria-atomic="true"
      {...props}
      data-slot="info-bar"
      data-severity={severity}
      className={cn(
        "relative flex w-full items-start gap-3 rounded-sm border border-scheme/25 px-4 py-2 text-sm text-foreground",
        severity === "informational" && "bg-foreground/3",
        severity === "success" && "bg-success",
        severity === "warning" && "bg-warning",
        severity === "error" && "bg-danger",
        closable && "pr-2",
        className,
      )}
    >
      {iconVisible && (
        <span className="flex h-8 shrink-0 items-center" aria-hidden="true">
          <SegoeIcon
            data-slot="info-bar-icon"
            icon={icons[severity]}
            size={16}
            className={clsxLite(
              severity === "informational" && "text-primary",
              severity === "success" && "text-success-foreground",
              severity === "warning" && "text-warning-foreground",
              severity === "error" && "text-danger-foreground",
            )}
          />
        </span>
      )}
      <div className="min-w-0 flex-1 py-1">
        <span className="sr-only">{severity}: </span>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 leading-6">
          {title && <span className="font-semibold">{title}</span>}
          {message && <span className="min-w-0 break-words">{message}</span>}
          {action && (
            <div data-slot="info-bar-action" className="max-w-full mt-1">
              {action}
            </div>
          )}
        </div>
        {children}
      </div>
      {closable && (
        <Button
          variant="subtle"
          size="icon"
          className="size-8"
          aria-label={closeLabel}
          onClick={() => {
            if (open === undefined) setLocalOpen(false);
            onOpenChange?.(false);
          }}
        >
          <SegoeIcon icon="Cancel" size={12} />
        </Button>
      )}
    </div>
  );
}
