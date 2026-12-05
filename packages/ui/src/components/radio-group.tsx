"use client";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup as Primitive } from "@base-ui/react/radio-group";
import { type ComponentProps, type ReactNode, useId } from "react";
import { checkboxRadioControlClassNames } from "../lib/component-class-names";
import { cn } from "../lib/utils";

export function RadioGroup({
  className,
  ...props
}: Omit<Primitive.Props, "className"> & { className?: string }) {
  return (
    <Primitive
      {...props}
      data-slot="radio-group"
      className={cn("grid gap-3 text-sm", className)}
    />
  );
}

export type RadioGroupItemProps = Omit<Radio.Root.Props, "className"> & {
  className?: string;
  size?: "sm" | "md" | "lg";
};

export function RadioGroupItem({
  className,
  size = "md",
  children,
  ...props
}: RadioGroupItemProps) {
  return (
    <Radio.Root
      {...props}
      data-slot="radio-group-item"
      className={cn(
        checkboxRadioControlClassNames,
        "fluent-radio data-disabled:opacity-50 rounded-full border-input",
        size === "sm" && "size-4",
        size === "md" && "size-5",
        size === "lg" && "size-6",
        className,
      )}
    >
      <Radio.Indicator
        keepMounted
        data-slot="radio-group-indicator"
        className="fluent-radio-dot absolute inset-0 rounded-full bg-scheme"
      />
      {children}
    </Radio.Root>
  );
}

export function RadioGroupItemPlus({
  children,
  value,
  indicatorProps,
  className,
  htmlFor,
  ...props
}: ComponentProps<"label"> & {
  value: RadioGroupItemProps["value"];
  indicatorProps?: Omit<RadioGroupItemProps, "value">;
}) {
  const generatedId = useId();
  const id = indicatorProps?.id ?? htmlFor ?? generatedId;
  return (
    <label
      {...props}
      htmlFor={id}
      className={cn(
        "fluent-radio-label has-data-disabled:opacity-70 has-data-disabled:pointer-events-none inline-flex items-center gap-2 pb-px text-[15px]",
        className,
      )}
    >
      <RadioGroupItem {...indicatorProps} id={id} value={value} />
      {children}
    </label>
  );
}

export function RadioItem({
  label,
  className,
  controlClassName,
  ...props
}: RadioGroupItemProps & { label: ReactNode; controlClassName?: string }) {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  return (
    <RadioGroupItemPlus
      htmlFor={id}
      className={className}
      value={props.value}
      indicatorProps={{ ...props, id, className: controlClassName }}
    >
      {label}
    </RadioGroupItemPlus>
  );
}
