"use client";
import { Popover as Primitive } from "@base-ui/react/popover";
import { dropdownMenuPopupBaseClassNames } from "../lib/component-class-names";
import { cn } from "../lib/utils";
export const Popover = Primitive.Root;
export const PopoverTrigger = Primitive.Trigger;
export const PopoverTitle = Primitive.Title;
export const PopoverDescription = Primitive.Description;
export const PopoverClose = Primitive.Close;
export function PopoverContent({
  className,
  positionerProps,
  ...props
}: Omit<Primitive.Popup.Props, "className"> & {
  className?: string;
  positionerProps?: Omit<Primitive.Positioner.Props, "children">;
}) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        sideOffset={8}
        className="z-50"
        {...positionerProps}
      >
        <Primitive.Popup
          {...props}
          className={(state) =>
            cn(
              dropdownMenuPopupBaseClassNames,
              "fluent-flyout elevation-32 py-3 px-4 data-ending-style:pointer-events-none max-w-80",
              "[transform:translate(0,0)] [transition:opacity_200ms_ease-out,transform_200ms_cubic-bezier(0.333333,0.666667,0.666667,1)]",
              state.side === "top"
                ? "[--flyout-enter-x:0px] [--flyout-enter-y:8px]"
                : state.side === "left"
                  ? "[--flyout-enter-x:8px] [--flyout-enter-y:0px]"
                  : state.side === "right"
                    ? "[--flyout-enter-x:-8px] [--flyout-enter-y:0px]"
                    : "[--flyout-enter-x:0px] [--flyout-enter-y:-8px]",
              className,
            )
          }
          style={(state) => ({
            maxHeight: "var(--available-height)",
            ...(typeof props.style === "function"
              ? props.style(state)
              : props.style),
          })}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
