"use client";

import { Tooltip as Primitive } from "@base-ui/react/tooltip";
import { createContext, useContext, useId } from "react";
import { cn } from "../lib/utils";

const TooltipId = createContext<string | undefined>(undefined);

export function Tooltip(props: Primitive.Root.Props) {
  const id = useId();
  return (
    <TooltipId.Provider value={id}>
      <Primitive.Root {...props} />
    </TooltipId.Provider>
  );
}

export function TooltipTrigger(props: Primitive.Trigger.Props) {
  const id = useContext(TooltipId);
  return <Primitive.Trigger aria-describedby={id} {...props} />;
}

/** Share hover delays between nearby tooltips. Keyboard focus opens immediately. */
export function TooltipProvider(props: Primitive.Provider.Props) {
  return <Primitive.Provider delay={300} {...props} />;
}

export function TooltipContent({
  className,
  side = "top",
  align = "center",
  sideOffset = 8,
  positionerProps,
  ...props
}: Omit<Primitive.Popup.Props, "className"> & {
  className?: string;
  side?: Primitive.Positioner.Props["side"];
  align?: Primitive.Positioner.Props["align"];
  sideOffset?: Primitive.Positioner.Props["sideOffset"];
  positionerProps?: Omit<Primitive.Positioner.Props, "children">;
}) {
  const id = useContext(TooltipId);
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="z-50"
        {...positionerProps}
      >
        <Primitive.Popup
          id={id}
          role="tooltip"
          {...props}
          data-slot="tooltip-content"
          className={cn(
            "elevation-16 max-w-[min(320px,var(--available-width))] rounded-[4px] border border-solid border-(--tooltip-border) [background:var(--tooltip-background)] text-[color:var(--tooltip-foreground)] pt-1.5 px-2.25 pb-2 text-[12px] leading-4.5 [overflow-wrap:anywhere] opacity-100 transition-opacity duration-150 ease-[ease] data-starting-style:opacity-0 data-ending-style:opacity-0 data-instant:transition-none supports-[backdrop-filter:blur(20px)]:[background:var(--tooltip-acrylic)] supports-[backdrop-filter:blur(20px)]:[backdrop-filter:blur(20px)_saturate(150%)]",
            className,
          )}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
