"use client";

import {
  DirectionProvider,
  useDirection,
} from "@base-ui/react/direction-provider";
import { ScrollArea as Primitive } from "@base-ui/react/scroll-area";
import { type RefObject, useEffect, useRef, useState } from "react";
import { useRepeatButton } from "../lib/use-repeat-button";
import { cn, orUndefined } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export type ScrollAreaProps = Omit<Primitive.Root.Props, "className"> & {
  className?: string;
  viewportClassName?: string;
  viewportProps?: Omit<
    Primitive.Viewport.Props,
    "children" | "className" | "ref"
  >;
};

function ScrollArrow({
  orientation,
  end,
  viewport,
}: {
  orientation: "vertical" | "horizontal";
  end: boolean;
  viewport: RefObject<HTMLDivElement | null>;
}) {
  const vertical = orientation === "vertical";
  const direction = useDirection();
  const { ref, ...handlers } = useRepeatButton({
    focusOnPress: false,
    interval: 50,
    onRepeat() {
      const element = viewport.current;
      if (!element) return false;
      const property = vertical ? "scrollTop" : "scrollLeft";
      const before = element[property];
      const sign = (end ? 1 : -1) * (!vertical && direction === "rtl" ? -1 : 1);
      element.scrollBy({
        [vertical ? "top" : "left"]: sign * 16,
        behavior: "instant",
      });
      return element[property] !== before;
    },
  });
  return (
    <button
      {...handlers}
      ref={ref as RefObject<HTMLButtonElement | null>}
      type="button"
      tabIndex={-1}
      aria-label={`Scroll ${vertical ? (end ? "down" : "up") : end ? "to end" : "to start"}`}
      data-slot="scrollbar-button"
      data-end={orUndefined(end)}
      className="fluent-scrollbar-button"
      onMouseDown={(event) => event.preventDefault()}
      onPointerDown={(event) => {
        // The track treats pointer presses as jumps; arrows own their presses.
        event.stopPropagation();
        handlers.onPointerDown(event);
      }}
    >
      <SegoeIcon
        data-slot="scrollbar-icon"
        icon={
          vertical
            ? end
              ? "CaretDownSolid8"
              : "CaretUpSolid8"
            : end !== (direction === "rtl")
              ? "CaretRightSolid8"
              : "CaretLeftSolid8"
        }
      />
    </button>
  );
}

function Scrollbar({
  orientation,
  viewport,
}: {
  orientation: "vertical" | "horizontal";
  viewport: RefObject<HTMLDivElement | null>;
}) {
  return (
    <Primitive.Scrollbar
      orientation={orientation}
      data-slot="scrollbar"
      className="fluent-scrollbar box-border z-10 flex opacity-0 bg-transparent data-[orientation=vertical]:w-[var(--scrollbar-size)] data-[orientation=vertical]:flex-col data-[orientation=horizontal]:h-[var(--scrollbar-size)] data-hovering:opacity-100 data-scrolling:opacity-100 hover:opacity-100 has-[:active]:opacity-100"
      style={
        orientation === "vertical"
          ? {
              top: "var(--scrollbar-inset)",
              bottom:
                "calc(var(--scroll-area-corner-height, 0px) + var(--scrollbar-inset))",
              insetInlineEnd: "var(--scrollbar-inset)",
            }
          : {
              insetInlineStart: "var(--scrollbar-inset)",
              insetInlineEnd:
                "calc(var(--scroll-area-corner-width, 0px) + var(--scrollbar-inset))",
              bottom: "var(--scrollbar-inset)",
            }
      }
    >
      <ScrollArrow orientation={orientation} end={false} viewport={viewport} />
      <Primitive.Thumb
        data-slot="scrollbar-thumb"
        className="fluent-scrollbar-thumb"
      />
      <ScrollArrow orientation={orientation} end viewport={viewport} />
    </Primitive.Scrollbar>
  );
}

export function ScrollArea({
  children,
  className,
  viewportClassName,
  viewportProps,
  dir,
  ...props
}: ScrollAreaProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const inheritedDirection = useDirection();
  const [direction, setDirection] = useState(inheritedDirection);
  useEffect(() => {
    if (viewport.current) {
      setDirection(
        dir === "rtl" || dir === "ltr"
          ? dir
          : getComputedStyle(viewport.current).direction === "rtl"
            ? "rtl"
            : inheritedDirection,
      );
    }
  }, [dir, inheritedDirection]);
  return (
    <DirectionProvider
      direction={dir === "rtl" || dir === "ltr" ? dir : direction}
    >
      <Primitive.Root
        {...props}
        dir={dir}
        data-slot="scroll-area"
        className={cn("fluent-scroll-area relative overflow-hidden", className)}
      >
        <Primitive.Viewport
          {...viewportProps}
          ref={viewport}
          data-slot="scroll-area-viewport"
          className={cn(
            "size-full overscroll-contain rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            viewportClassName,
          )}
        >
          <Primitive.Content data-slot="scroll-area-content">
            {children}
          </Primitive.Content>
        </Primitive.Viewport>
        <Scrollbar orientation="vertical" viewport={viewport} />
        <Scrollbar orientation="horizontal" viewport={viewport} />
        <Primitive.Corner
          data-slot="scrollbar-corner"
          className="fluent-scrollbar-corner"
        />
      </Primitive.Root>
    </DirectionProvider>
  );
}
