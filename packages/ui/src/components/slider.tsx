"use client";
import { Slider as Primitive } from "@base-ui/react/slider";
import { useEffect, useRef, useState } from "react";
import { clsxLite, cn } from "../lib/utils";
import { Tooltip, TooltipContent } from "./tooltip";

export type SliderProps<Value extends number | readonly number[] = number> =
  Omit<Primitive.Root.Props<Value>, "className"> & {
    className?: string;
    label: string;
    thumbLabels?: readonly string[];
    marks?: readonly number[];
    showLabel?: boolean;
    showValue?: boolean;
    getAriaValueText?: Primitive.Thumb.Props["getAriaValueText"];
    /** Show the current value on hover, focus, and drag. */
    showValueTooltip?: boolean;
    tooltipSide?: "top" | "bottom" | "left" | "right";
    /** Delay before showing the value on hover, in milliseconds. */
    tooltipDelay?: number;
  };

export function Slider<Value extends number | readonly number[] = number>({
  className,
  label,
  thumbLabels,
  marks = [],
  showLabel = false,
  showValue = false,
  min = 0,
  max = 100,
  orientation = "horizontal",
  getAriaValueText,
  showValueTooltip = true,
  tooltipSide,
  tooltipDelay = 300,
  ...props
}: SliderProps<Value>) {
  const vertical = orientation === "vertical";
  const values = props.value ?? props.defaultValue;
  const thumbCount = Array.isArray(values) ? values.length : 1;
  const visibleMarks = marks.filter((mark) => mark >= min && mark <= max);
  const percent = (mark: number) => ((mark - min) / (max - min)) * 100;
  return (
    <Primitive.Root
      {...props}
      min={min}
      max={max}
      orientation={orientation}
      data-slot="slider"
      className={cn(
        vertical ? "h-56 w-6" : "w-56",
        !vertical && visibleMarks.length > 0 && "pb-5",
        className,
      )}
    >
      {(showLabel || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          {showLabel && <Primitive.Label>{label}</Primitive.Label>}
          {showValue && <Primitive.Value className="tabular-nums" />}
        </div>
      )}
      <Primitive.Control
        data-slot="slider-control"
        className={clsxLite(
          "relative flex touch-none select-none items-center justify-center data-disabled:cursor-not-allowed",
          vertical ? "h-full w-6 py-[11px]" : "h-6 w-full px-[11px]",
        )}
      >
        <Primitive.Track
          data-slot="slider-track"
          className={clsxLite(
            "relative rounded-full bg-foreground/40 data-disabled:bg-foreground/20",
            vertical ? "h-full w-1" : "h-1 w-full",
          )}
        >
          <Primitive.Indicator
            data-slot="slider-indicator"
            className="rounded-full bg-primary data-disabled:bg-muted-foreground/40"
          />
          {visibleMarks.map((mark) => (
            <span
              key={mark}
              aria-hidden="true"
              data-slot="slider-mark"
              className="pointer-events-none absolute size-1 rounded-full bg-muted-foreground"
              style={
                vertical
                  ? {
                      bottom: `${percent(mark)}%`,
                      left: "50%",
                      transform: "translate(-50%, 50%)",
                    }
                  : {
                      left: `${percent(mark)}%`,
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                    }
              }
            />
          ))}
          {visibleMarks.length > 0 && (
            <div
              aria-hidden="true"
              data-slot="slider-mark-labels"
              className="pointer-events-none absolute inset-0 text-xs text-muted-foreground"
            >
              {visibleMarks.map((mark) => (
                <span
                  key={mark}
                  className="absolute tabular-nums"
                  style={
                    vertical
                      ? {
                          bottom: `${percent(mark)}%`,
                          left: 18,
                          transform: "translateY(50%)",
                        }
                      : {
                          left: `${percent(mark)}%`,
                          top: 16,
                          transform: "translateX(-50%)",
                        }
                  }
                >
                  {mark}
                </span>
              ))}
            </div>
          )}
          {Array.from({ length: thumbCount }, (_, index) => (
            <SliderThumb
              // biome-ignore lint/suspicious/noArrayIndexKey: Thumb identity is its fixed position in the values array.
              key={index}
              index={index}
              label={
                thumbLabels?.[index] ??
                (thumbCount === 1 ? label : `${label} ${index + 1}`)
              }
              getAriaValueText={getAriaValueText}
              showTooltip={showValueTooltip}
              delay={tooltipDelay}
              side={tooltipSide ?? (vertical ? "left" : "top")}
            />
          ))}
        </Primitive.Track>
      </Primitive.Control>
    </Primitive.Root>
  );
}

function SliderThumb({
  index,
  label,
  getAriaValueText,
  showTooltip,
  side,
  delay,
}: {
  index: number;
  label: string;
  getAriaValueText: SliderProps["getAriaValueText"];
  showTooltip: boolean;
  side: NonNullable<SliderProps["tooltipSide"]>;
  delay: number;
}) {
  const anchor = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [hoverReady, setHoverReady] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (!hovered || !showTooltip) return;
    const timer = window.setTimeout(
      () => setHoverReady(true),
      Math.max(0, delay),
    );
    return () => window.clearTimeout(timer);
  }, [hovered, showTooltip, delay]);
  useEffect(() => {
    // Pointer focus must not keep the value visible after a drag or track click.
    // Listen on the document because a drag can finish outside the thumb.
    const clearPointerFocus = () => {
      setFocused(false);
      setHovered(false);
      setHoverReady(false);
    };
    document.addEventListener("pointerdown", clearPointerFocus, true);
    document.addEventListener("pointerup", clearPointerFocus, true);
    document.addEventListener("pointercancel", clearPointerFocus, true);
    return () => {
      document.removeEventListener("pointerdown", clearPointerFocus, true);
      document.removeEventListener("pointerup", clearPointerFocus, true);
      document.removeEventListener("pointercancel", clearPointerFocus, true);
    };
  }, []);
  return (
    <Primitive.Thumb
      index={index}
      ref={anchor}
      data-slot="slider-thumb"
      aria-label={label}
      getAriaValueText={getAriaValueText}
      className="fluent-slider-thumb flex size-5.5 items-center justify-center border border-solid border-foreground/10 rounded-full bg-popover outline-none has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-solid has-[:focus-visible]:outline-opposite has-[:focus-visible]:outline-offset-2"
      onMouseEnter={() => {
        setHoverReady(false);
        setHovered(true);
        setDismissed(false);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setHoverReady(false);
      }}
      onFocus={(event) => {
        setFocused(event.currentTarget.matches(":focus-visible"));
        setDismissed(false);
      }}
      onBlur={() => {
        setFocused(false);
        setHovered(false);
        setHoverReady(false);
      }}
      onKeyDown={(event) => {
        setFocused(true);
        setDismissed(event.key === "Escape");
      }}
      render={(thumbProps, state) => (
        <div
          {...thumbProps}
          data-thumb-dragging={
            state.dragging && state.activeThumbIndex === index ? "" : undefined
          }
        >
          {thumbProps.children}
          <Tooltip
            open={
              showTooltip &&
              !state.disabled &&
              ((state.dragging && state.activeThumbIndex === index) ||
                (!dismissed && ((hovered && hoverReady) || focused)))
            }
            onOpenChange={(open) => setDismissed(!open)}
          >
            <TooltipContent
              side={side}
              positionerProps={{ anchor }}
              className="pointer-events-none tabular-nums"
              aria-hidden="true"
            >
              <Primitive.Value className={"-mt-0.5"}>
                {(formattedValues) => formattedValues[index]}
              </Primitive.Value>
            </TooltipContent>
          </Tooltip>
        </div>
      )}
    />
  );
}
