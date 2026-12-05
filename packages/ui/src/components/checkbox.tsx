"use client";
import { Checkbox as Primitive } from "@base-ui/react/checkbox";
import { type ReactNode, useId } from "react";
import { Minus } from "../icons";
import { checkboxRadioControlClassNames } from "../lib/component-class-names";
import { cn } from "../lib/utils";

export function Checkbox({
  label,
  className,
  ...props
}: Omit<Primitive.Root.Props, "className"> & {
  label?: ReactNode;
  className?: string;
}) {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  const control = (
    <Primitive.Root
      {...props}
      id={id}
      className={cn(
        checkboxRadioControlClassNames,
        "fluent-checkbox border-foreground/50 rounded-sm hover:bg-foreground/5 group-hover/btn:bg-foreground/5 active:border-foreground/20 group-active/btn:border-foreground/20 data-checked:border-primary data-indeterminate:bg-primary data-indeterminate:border-primary data-checked:hover:bg-primary/90 data-checked:group-hover/btn:bg-primary/90 data-checked:active:bg-primary/80 data-checked:group-active/btn:bg-primary/80 data-disabled:opacity-80 data-disabled:cursor-not-allowed",
        className,
      )}
    >
      <Primitive.Indicator
        keepMounted
        className="flex size-full items-center justify-center text-primary-foreground"
      >
        {props.indeterminate ? (
          <Minus size={14} />
        ) : (
          <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full">
            <polyline
              className="opacity-0 transition-[stroke-dashoffset] duration-200 ease-linear [.fluent-checkbox[data-checked]_&]:opacity-100 [.fluent-checkbox[data-checked]_&]:[stroke-dashoffset:0]"
              fill="none"
              stroke="currentColor"
              strokeWidth={8}
              strokeDasharray={70}
              strokeDashoffset={70}
              points="25.5,53.5 39.5,67.5 72.5,34.5"
            />
          </svg>
        )}
      </Primitive.Indicator>
    </Primitive.Root>
  );
  return label ? (
    <label
      htmlFor={id}
      className="fluent-checkbox-label group/btn has-data-disabled:pointer-events-none has-data-disabled:text-muted-foreground relative inline-flex items-center gap-2 text-sm select-none"
    >
      {control}
      {label}
    </label>
  ) : (
    control
  );
}
