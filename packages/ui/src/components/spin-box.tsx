"use client";

import { NumberField } from "@base-ui/react/number-field";
import { useState } from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";
import { Button } from "./button";
import { Input } from "./input";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./popover";

export type SpinBoxProps = Omit<NumberField.Root.Props, "className"> & {
  className?: string;
  variant?: "inline" | "compact" | "stacked";
  label: string;
};

/** Integer and decimal input, with inline, stacked, or flyout steppers. */
export function SpinBox({
  className,
  variant = "inline",
  label,
  disabled,
  readOnly,
  ...props
}: SpinBoxProps) {
  const [open, setOpen] = useState(false);
  const unavailable = disabled || readOnly;
  const steppers = (compact = false) => (
    <div
      className={clsxLite(
        "flex",
        compact || variant === "stacked" ? "flex-col gap-0" : "gap-1",
      )}
    >
      <NumberField.Increment
        render={<Button variant="subtle" size="icon" />}
        className={clsxLite(
          "h-6 w-8 p-0",
          compact && "size-9",
          variant === "stacked" && "h-3.5 w-7",
        )}
      >
        <SegoeIcon icon="ChevronUp" size={variant === "stacked" ? 8 : 10} />
      </NumberField.Increment>
      <NumberField.Decrement
        render={<Button variant="subtle" size="icon" />}
        className={clsxLite(
          "h-6 w-8 p-0",
          compact && "size-9",
          variant === "stacked" && "h-3.5 w-7",
        )}
      >
        <SegoeIcon icon="ChevronDown" size={variant === "stacked" ? 8 : 10} />
      </NumberField.Decrement>
    </div>
  );
  const inputGroup = (
    <NumberField.Group className="relative" inert={disabled}>
      <NumberField.Input
        aria-label={label}
        render={<Input />}
        style={{
          paddingRight: readOnly ? 10 : variant === "inline" ? 80 : 40,
        }}
        onFocus={() => {
          if (variant === "compact" && !unavailable) setOpen(true);
        }}
      />
      {!readOnly && (
        <div className="absolute inset-y-0 right-1 flex items-center">
          {variant !== "compact" ? (
            steppers()
          ) : (
            <PopoverTrigger
              disabled={disabled}
              aria-label={`Adjust ${label}`}
              render={<Button variant="subtle" size="icon" />}
              className="size-7 flex-col gap-0 p-0"
            >
              <SegoeIcon icon="ChevronUp" size={9} />
              <SegoeIcon icon="ChevronDown" size={9} />
            </PopoverTrigger>
          )}
        </div>
      )}
    </NumberField.Group>
  );
  return (
    <NumberField.Root
      {...props}
      disabled={disabled}
      readOnly={readOnly}
      className={cn("w-48", className)}
    >
      {variant === "compact" ? (
        <Popover open={open && !unavailable} onOpenChange={setOpen}>
          {inputGroup}
          <PopoverContent
            className="spin-box-flyout before:elevation-32"
            initialFocus={false}
            positionerProps={{
              side: "bottom",
              align: "center",
              sideOffset: ({ anchor, positioner }) =>
                -(anchor.height + positioner.height) / 2,
              collisionAvoidance: { side: "shift", align: "shift" },
            }}
          >
            <PopoverTitle className="sr-only">Adjust {label}</PopoverTitle>
            {steppers(true)}
          </PopoverContent>
        </Popover>
      ) : (
        inputGroup
      )}
    </NumberField.Root>
  );
}
