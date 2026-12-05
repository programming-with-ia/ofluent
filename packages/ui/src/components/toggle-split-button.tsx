"use client";

import { type ComponentProps, useState } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";
import { Button, type ButtonProps, buttonVariants } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import type { SplitButtonAction } from "./split-button";
import { Toggle } from "./toggle";

export type ToggleSplitButtonProps = Omit<
  ComponentProps<typeof Toggle>,
  "className" | "value"
> & {
  actions: SplitButtonAction[];
  className?: string;
  size?: ButtonProps["size"];
  menuLabel?: string;
};

/** A toggle and an independent menu sharing one outline and selected appearance. */
export function ToggleSplitButton({
  children,
  actions,
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  disabled = false,
  size = "default",
  className,
  menuLabel = "More options",
  ...props
}: ToggleSplitButtonProps) {
  const [localPressed, setLocalPressed] = useState(defaultPressed);
  const [open, setOpen] = useState(false);
  const pressed = pressedProp ?? localPressed;
  const menuDisabled = disabled || actions.length === 0;

  return (
    <div
      data-slot="toggle-split-button"
      data-pressed={pressed ? "" : undefined}
      className={cn("inline-flex items-stretch", className)}
    >
      <Toggle
        {...props}
        pressed={pressed}
        onPressedChange={(nextPressed, details) => {
          onPressedChange?.(nextPressed, details);
          if (!details.isCanceled && pressedProp === undefined) {
            setLocalPressed(nextPressed);
          }
        }}
        disabled={disabled}
        className={clsxLite(
          buttonVariants({ size, variant: "secondary" }),
          "relative rounded-e-none focus-visible:z-10",
          pressed && "border-e-primary-foreground/20",
        )}
      >
        {children}
      </Toggle>
      <DropdownMenu open={open && !menuDisabled} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          disabled={menuDisabled}
          aria-label={menuLabel}
          render={
            <Button
              variant={pressed ? "primary" : "secondary"}
              size={size}
              className="group relative w-8 self-stretch rounded-s-none border-s-0 px-0 focus-visible:z-10"
            />
          }
        >
          <SegoeIcon
            icon="ChevronDown"
            size={10}
            className="transition-transform duration-150 group-active:translate-y-px"
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map((action) => (
            <DropdownMenuItem
              key={action.label}
              onClick={action.onClick}
              disabled={action.disabled}
            >
              {action.icon}
              {action.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
