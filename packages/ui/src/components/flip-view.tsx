"use client";

import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react";
import {
  Children,
  type ComponentProps,
  isValidElement,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { installFlipViewMotion } from "../lib/flip-view-motion";
import { clsxLite, cn, orUndefined } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

const flipViewButtonClassNames =
  "fluent-flip-view-button absolute top-1/2 start-0.5 grid place-items-center w-4 h-9.5 p-0 border-0 rounded-[4px] opacity-0 pointer-events-none data-next:start-auto data-next:end-0.5 focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-2";

export type FlipViewApi = UseEmblaCarouselType[1];
export type FlipViewOptions = Parameters<typeof useEmblaCarousel>[0];
export type FlipViewPlugins = Parameters<typeof useEmblaCarousel>[1];
export type FlipViewItemProps = ComponentProps<"div"> & { label?: string };

export function FlipViewItem({
  label: _label,
  className,
  ...props
}: FlipViewItemProps) {
  return (
    <div
      {...props}
      className={clsxLite("fluent-flip-view-content", className)}
    />
  );
}

export type FlipViewProps = Omit<
  ComponentProps<"section">,
  "children" | "onChange"
> & {
  children?: ReactNode;
  orientation?: "horizontal" | "vertical";
  selectedIndex?: number;
  defaultSelectedIndex?: number;
  onSelectedIndexChange?: (index: number) => void;
  disabled?: boolean;
  loop?: boolean;
  opts?: FlipViewOptions;
  plugins?: FlipViewPlugins;
  setApi?: (api: FlipViewApi) => void;
  previousLabel?: string;
  nextLabel?: string;
};

/** A one-page-at-a-time FlipView with hover navigation. */
export function FlipView({
  children,
  orientation = "horizontal",
  selectedIndex,
  defaultSelectedIndex = 0,
  onSelectedIndexChange,
  disabled = false,
  loop,
  opts,
  plugins,
  setApi,
  previousLabel = "Previous item",
  nextLabel = "Next item",
  dir = "ltr",
  className,
  onKeyDown,
  "aria-label": label = "Flip view",
  ...props
}: FlipViewProps) {
  const items = Children.toArray(children);
  const clamp = (index: number) =>
    Math.max(0, Math.min(Math.trunc(index) || 0, items.length - 1));
  const [current, setCurrent] = useState(
    clamp(selectedIndex ?? defaultSelectedIndex),
  );
  const [available, setAvailable] = useState({ previous: false, next: false });
  const onChange = useRef(onSelectedIndexChange);
  onChange.current = onSelectedIndexChange;
  const initialIndex = useRef(clamp(selectedIndex ?? defaultSelectedIndex));
  const { startIndex: _startIndex, ...options } = opts ?? {};
  const vertical = orientation === "vertical";
  const direction = dir === "rtl" ? "rtl" : "ltr";
  const [viewportRef, api] = useEmblaCarousel(
    {
      align: "start",
      containScroll: false,
      duration: 25,
      ...options,
      axis: vertical ? "y" : "x",
      direction,
      loop: loop ?? opts?.loop ?? false,
      watchDrag: disabled ? false : (opts?.watchDrag ?? true),
      watchFocus: disabled ? false : (opts?.watchFocus ?? true),
    },
    plugins,
  );

  useEffect(() => {
    if (!api) return;
    let cleanup = installFlipViewMotion(api);
    const reinitialize = () => {
      cleanup();
      cleanup = installFlipViewMotion(api);
    };
    api.on("reInit", reinitialize);
    return () => {
      api.off("reInit", reinitialize);
      cleanup();
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    setApi?.(api);
    return () => setApi?.(undefined);
  }, [api, setApi]);

  useEffect(() => {
    if (!api) return;
    api.scrollTo(initialIndex.current, true);
    const sync = () => {
      setCurrent(api.selectedScrollSnap());
      setAvailable({
        previous: api.canScrollPrev(),
        next: api.canScrollNext(),
      });
    };
    const select = () => {
      sync();
      onChange.current?.(api.selectedScrollSnap());
    };
    sync();
    api.on("select", select).on("reInit", sync);
    return () => {
      api.off("select", select).off("reInit", sync);
    };
  }, [api]);

  const target = selectedIndex === undefined ? undefined : clamp(selectedIndex);
  useEffect(() => {
    if (
      target !== undefined &&
      (current !== target || api?.selectedScrollSnap() !== target)
    ) {
      api?.scrollTo(target);
    }
  }, [api, target, current]);

  const move = (next: boolean) => {
    if (disabled) return;
    if (next) api?.scrollNext();
    else api?.scrollPrev();
  };

  return (
    <section
      {...props}
      dir={direction}
      aria-label={label}
      aria-roledescription="carousel"
      aria-disabled={orUndefined(disabled)}
      tabIndex={disabled || !items.length ? -1 : 0}
      data-slot="flip-view"
      data-orientation={orientation}
      data-selected-index={items.length ? current : -1}
      data-disabled={orUndefined(disabled)}
      className={cn(
        "fluent-flip-view relative w-120 max-w-full h-67.5 rounded-[4px] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-ring focus-visible:outline-offset-3 data-disabled:opacity-50",
        className,
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (
          event.defaultPrevented ||
          disabled ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.target !== event.currentTarget
        )
          return;
        const previous = vertical
          ? "ArrowUp"
          : direction === "rtl"
            ? "ArrowRight"
            : "ArrowLeft";
        const next = vertical
          ? "ArrowDown"
          : direction === "rtl"
            ? "ArrowLeft"
            : "ArrowRight";
        if (event.key === previous || event.key === next) {
          event.preventDefault();
          move(event.key === next);
        } else if (event.key === "Home" || event.key === "End") {
          event.preventDefault();
          api?.scrollTo(event.key === "Home" ? 0 : items.length - 1);
        }
      }}
    >
      <div ref={viewportRef} className="fluent-flip-view-viewport">
        <div className="fluent-flip-view-track">
          {items.map((item, index) => (
            // biome-ignore lint/a11y/useSemanticElements: A carousel slide is a group, not a form fieldset.
            <div
              key={isValidElement(item) ? item.key : index}
              className="fluent-flip-view-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${items.length}${isValidElement<FlipViewItemProps>(item) && item.props.label ? `: ${item.props.label}` : ""}`}
              aria-hidden={orUndefined(index !== current)}
              inert={disabled || index !== current}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className={flipViewButtonClassNames}
        aria-label={previousLabel}
        disabled={disabled || !available.previous}
        data-available={orUndefined(!disabled && available.previous)}
        onClick={() => move(false)}
      >
        <SegoeIcon
          icon={
            vertical
              ? "CaretUpSolid8"
              : direction === "rtl"
                ? "CaretRightSolid8"
                : "CaretLeftSolid8"
          }
        />
      </button>
      <button
        type="button"
        className={flipViewButtonClassNames}
        aria-label={nextLabel}
        data-next=""
        disabled={disabled || !available.next}
        data-available={orUndefined(!disabled && available.next)}
        onClick={() => move(true)}
      >
        <SegoeIcon
          icon={
            vertical
              ? "CaretDownSolid8"
              : direction === "rtl"
                ? "CaretLeftSolid8"
                : "CaretRightSolid8"
          }
        />
      </button>
      <output className="sr-only" aria-live="polite" aria-atomic="true">
        {items.length ? `Item ${current + 1} of ${items.length}` : "No items"}
      </output>
    </section>
  );
}
