"use client";
import { type ReactNode, useState } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";
import { Button, type ButtonProps } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

export type SplitButtonAction = {
  label: string;
  onClick: () => void;
  icon?: ReactNode;
  disabled?: boolean;
};

export type SplitButtonProps = Omit<ButtonProps, "className"> & {
  actions: SplitButtonAction[];
  className?: string;
  menuLabel?: string;
};

/** A default action and a separate menu trigger sharing one button outline. */
export function SplitButton({
  children,
  actions,
  disabled,
  variant = "secondary",
  size = "default",
  className,
  menuLabel = "More actions",
  ...props
}: SplitButtonProps) {
  const [open, setOpen] = useState(false);
  const menuDisabled = disabled || actions.length === 0;
  return (
    <div
      data-slot="split-button"
      className={cn("inline-flex items-stretch", className)}
    >
      <Button
        {...props}
        disabled={disabled}
        variant={variant}
        size={size}
        className={clsxLite(
          "relative rounded-e-none focus-visible:z-10",
          (variant === "primary" || variant === "default") &&
            "border-e-primary-foreground/20",
        )}
      >
        {children}
      </Button>
      <DropdownMenu open={open && !menuDisabled} onOpenChange={setOpen}>
        <DropdownMenuTrigger
          disabled={menuDisabled}
          aria-label={menuLabel}
          render={
            <Button
              variant={variant}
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
