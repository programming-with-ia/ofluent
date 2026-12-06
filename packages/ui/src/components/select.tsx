"use client";
import { Select as Primitive } from "@base-ui/react/select";
import { ChevronDown } from "../icons";
import { listItemBaseClassNames } from "../lib/component-class-names";
import { clsxLite, cn } from "../lib/utils";
import { buttonVariants } from "./button";

export type SelectOption = { value: string; label: string; disabled?: boolean };
export function SelectItem({
  children,
  className,
  ...props
}: Omit<Primitive.Item.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Item
      {...props}
      className={cn(
        listItemBaseClassNames,
        "flex min-h-8 items-center gap-3 px-1.75 py-1.5",
        className,
      )}
    >
      <Primitive.ItemText>{children}</Primitive.ItemText>
    </Primitive.Item>
  );
}
export function SelectContent({
  children,
  className,
  ...props
}: Omit<Primitive.Popup.Props, "className"> & { className?: string }) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner sideOffset={4} className="z-50">
        <Primitive.Popup
          {...props}
          className={clsxLite("reference-select-popup", className)}
          style={(state) => ({
            width: "var(--anchor-width)",
            ...(typeof props.style === "function"
              ? props.style(state)
              : props.style),
          })}
        >
          <Primitive.ScrollUpArrow className="flex items-center justify-center py-1">
            <ChevronDown size={16} className="rotate-180" />
          </Primitive.ScrollUpArrow>
          <Primitive.List className="reference-select-list flex min-h-0 flex-col gap-1 overflow-x-hidden overflow-y-auto">
            {children}
          </Primitive.List>
          <Primitive.ScrollDownArrow className="flex items-center justify-center py-1">
            <ChevronDown size={16} />
          </Primitive.ScrollDownArrow>
          <div
            aria-hidden="true"
            className="reference-select-background elevation-32"
          />
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
export function Select({
  options,
  placeholder = "Choose an option",
  className,
  "aria-label": ariaLabel,
  ...props
}: Primitive.Root.Props<string> & {
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <Primitive.Root {...props} items={options}>
      <Primitive.Trigger
        aria-label={ariaLabel}
        className={cn(
          buttonVariants({ variant: "secondary" }),
          "group/select min-w-44 justify-between",
          className,
        )}
      >
        <Primitive.Value placeholder={placeholder} />
        <Primitive.Icon>
          <ChevronDown
            size={12}
            className="transition-transform duration-150 group-hover/select:translate-y-0.5 group-active/select:translate-y-0.5"
          />
        </Primitive.Icon>
      </Primitive.Trigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Primitive.Root>
  );
}
