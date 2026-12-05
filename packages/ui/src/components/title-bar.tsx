"use client";
import { Button as Primitive } from "@base-ui/react/button";
import type { ComponentProps } from "react";
import { cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export function Root({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      {...props}
      data-slot="title-bar"
      className={cn(
        "flex h-[var(--titlebar-h,2.5rem)] shrink-0 items-center pl-2",
        className,
      )}
    />
  );
}

export function Icon({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      {...props}
      data-slot="title-bar-icon"
      className={cn("mr-2 inline-flex size-5 items-center", className)}
    />
  );
}

export function Title({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      {...props}
      data-slot="title-bar-title"
      className={cn("text-sm", className)}
    />
  );
}

export function ToolButton({
  className,
  ...props
}: Omit<Primitive.Props, "className"> & { className?: string }) {
  return (
    <Primitive
      {...props}
      data-slot="title-bar-tool-button"
      className={cn(
        "inline-flex size-6 items-center justify-center rounded-sm hover:bg-card-transparent focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50",
        className,
      )}
    />
  );
}

export function Buttons({
  className,
  children,
  onMinimize,
  onMaximize,
  onClose,
  maximized = false,
  ...props
}: ComponentProps<"div"> & {
  onMinimize?: ComponentProps<typeof ToolButton>["onClick"];
  onMaximize?: ComponentProps<typeof ToolButton>["onClick"];
  onClose?: ComponentProps<typeof ToolButton>["onClick"];
  maximized?: boolean;
}) {
  return (
    <div
      {...props}
      data-slot="title-bar-buttons"
      className={cn("ml-auto flex self-stretch", className)}
    >
      {children ?? (
        <>
          <ToolButton
            aria-label="Minimize window"
            onClick={onMinimize}
            disabled={!onMinimize}
            className="h-auto w-12 rounded-none text-foreground/90"
          >
            <SegoeIcon icon="ChromeMinimize" className="text-[10px]" />
          </ToolButton>
          <ToolButton
            aria-label={maximized ? "Restore window" : "Maximize window"}
            onClick={onMaximize}
            disabled={!onMaximize}
            className="h-auto w-12 rounded-none text-foreground/90"
          >
            <SegoeIcon
              icon={maximized ? "ChromeRestore" : "ChromeMaximize"}
              className="text-[10px]"
            />
          </ToolButton>
          <ToolButton
            aria-label="Close window"
            onClick={onClose}
            disabled={!onClose}
            className="h-auto w-12 rounded-none text-foreground/90 hover:bg-destructive"
          >
            <SegoeIcon icon="ChromeClose" className="text-[10px]" />
          </ToolButton>
        </>
      )}
    </div>
  );
}

export {
  Root as TitleBar,
  Icon as TitleBarIcon,
  Title as TitleBarTitle,
  ToolButton as TitleBarToolButton,
  Buttons as TitleBarButtons,
};
