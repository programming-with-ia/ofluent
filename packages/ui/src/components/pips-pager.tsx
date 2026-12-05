"use client";

import { Button } from "@base-ui/react/button";
import {
  type ComponentProps,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { clsxLite, cn, orUndefined } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export type PipsPagerButtonVisibility =
  | "visible"
  | "visibleOnPointerOver"
  | "collapsed";
export type PipsPagerProps = Omit<
  ComponentProps<"nav">,
  "children" | "onChange"
> & {
  numberOfPages?: number;
  maxVisiblePips?: number;
  selectedPageIndex?: number;
  defaultSelectedPageIndex?: number;
  onSelectedPageIndexChange?: (index: number) => void;
  orientation?: "horizontal" | "vertical";
  previousButtonVisibility?: PipsPagerButtonVisibility;
  nextButtonVisibility?: PipsPagerButtonVisibility;
  wrapMode?: "none" | "wrap";
  disabled?: boolean;
  previousLabel?: string;
  nextLabel?: string;
  getPageLabel?: (index: number) => string;
};

const integer = (value: number, fallback: number) =>
  Number.isFinite(value) ? Math.trunc(value) : fallback;

/** Page indicators with a centered, scrolling pip window. */
export function PipsPager({
  numberOfPages = -1,
  maxVisiblePips = 5,
  selectedPageIndex,
  defaultSelectedPageIndex = 0,
  onSelectedPageIndexChange,
  orientation = "horizontal",
  previousButtonVisibility = "collapsed",
  nextButtonVisibility = "collapsed",
  wrapMode = "none",
  disabled = false,
  previousLabel = "Previous page",
  nextLabel = "Next page",
  getPageLabel = (index) => `Page ${index + 1}`,
  dir = "ltr",
  className,
  onKeyDown,
  "aria-label": label = "Pages",
  ...props
}: PipsPagerProps) {
  const pages = Math.max(-1, integer(numberOfPages, -1));
  const limit = Math.max(0, integer(maxVisiblePips, 5));
  const clamp = (index: number) =>
    Math.max(
      0,
      Math.min(
        integer(index, 0),
        pages < 0 ? Number.MAX_SAFE_INTEGER : Math.max(0, pages - 1),
      ),
    );
  const [localIndex, setLocalIndex] = useState(defaultSelectedPageIndex);
  const selected = clamp(selectedPageIndex ?? localIndex);
  const [knownPages, setKnownPages] = useState(Math.max(limit, selected + 2));
  const total = pages < 0 ? Math.max(knownPages, limit, selected + 2) : pages;
  const visible = Math.min(limit, total);
  const vertical = orientation === "vertical";
  const viewport = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<number, HTMLElement>());
  const [focused, setFocused] = useState<number | null>(null);

  // Keep local selection valid after the page count shrinks.
  useLayoutEffect(() => {
    if (selectedPageIndex === undefined) setLocalIndex(selected);
  }, [selected, selectedPageIndex]);

  const center = useCallback(
    (index: number, smooth: boolean) => {
      const node = viewport.current;
      if (!node) return;
      const offset = Math.max(
        0,
        Math.min(index * 12 - (visible * 12 - 12) / 2, (total - visible) * 12),
      );
      node.scrollTo({
        left: vertical ? 0 : dir === "rtl" ? -offset : offset,
        top: vertical ? offset : 0,
        behavior: smooth ? "smooth" : "instant",
      });
    },
    [visible, total, vertical, dir],
  );
  // Scroll only the pip viewport, never the surrounding page.
  useLayoutEffect(() => {
    center(selected, true);
  }, [selected, center]);

  const select = (index: number) => {
    if (disabled || !visible) return;
    const next = clamp(index);
    if (next === selected) return;
    if (pages < 0) setKnownPages(Math.max(total, next + 2));
    if (selectedPageIndex === undefined) setLocalIndex(next);
    onSelectedPageIndexChange?.(next);
  };
  const wrap = wrapMode === "wrap" && pages > 1;
  const navigate = (next: boolean) =>
    select(
      next
        ? wrap && selected === pages - 1
          ? 0
          : selected + 1
        : wrap && selected === 0
          ? pages - 1
          : selected - 1,
    );
  const navigation = (next: boolean, visibility: PipsPagerButtonVisibility) => {
    if (visibility === "collapsed") return null;
    const available =
      !disabled &&
      visible > 0 &&
      (next ? pages < 0 || selected < pages - 1 || wrap : selected > 0 || wrap);
    return (
      <Button
        className={clsxLite(
          "grid size-6 shrink-0 place-items-center rounded-[2px] border-0 bg-transparent p-0 text-inherit hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground [&:active_.segoe-icon]:scale-87.5",
          !available && "pointer-events-none opacity-0",
          available &&
            visibility === "visibleOnPointerOver" &&
            "opacity-0 group-hover/pips:opacity-100 group-focus-within/pips:opacity-100 [@media(hover:none)]:opacity-100",
        )}
        aria-label={next ? nextLabel : previousLabel}
        title={next ? nextLabel : previousLabel}
        disabled={!available}
        data-available={orUndefined(available)}
        data-visibility={visibility}
        onClick={() => navigate(next)}
      >
        <SegoeIcon
          icon={
            vertical
              ? next
                ? "CaretDownSolid8"
                : "CaretUpSolid8"
              : next !== (dir === "rtl")
                ? "CaretRightSolid8"
                : "CaretLeftSolid8"
          }
          size={8}
        />
      </Button>
    );
  };

  return (
    <nav
      {...props}
      dir={dir}
      aria-label={label}
      aria-disabled={orUndefined(disabled)}
      data-slot="pips-pager"
      data-orientation={orientation}
      data-selected-index={pages === 0 ? -1 : selected}
      data-disabled={orUndefined(disabled)}
      className={cn(
        "group/pips inline-flex max-w-full items-center text-foreground/60",
        vertical && "flex-col",
        disabled && "opacity-40",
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
          event.shiftKey
        )
          return;
        const index = Number((event.target as HTMLElement).dataset.pipIndex);
        if (!Number.isFinite(index)) return;
        let target = index;
        // Arrow keys move focus; activation selects the page.
        if (event.key === "ArrowLeft" || event.key === "ArrowUp")
          target +=
            !vertical && dir === "rtl" && event.key === "ArrowLeft" ? 1 : -1;
        else if (event.key === "ArrowRight" || event.key === "ArrowDown")
          target +=
            !vertical && dir === "rtl" && event.key === "ArrowRight" ? -1 : 1;
        else if (event.key === "Home") target = 0;
        else if (event.key === "End") target = total - 1;
        else return;
        event.preventDefault();
        target = Math.max(0, Math.min(target, total - 1));
        buttons.current.get(target)?.focus({ preventScroll: true });
        center(target, false);
      }}
    >
      {navigation(false, previousButtonVisibility)}
      <div
        ref={viewport}
        data-slot="pips-pager-viewport"
        className="shrink overflow-hidden"
        style={
          vertical
            ? { height: visible * 12, width: 24 }
            : { width: visible * 12, height: 24 }
        }
      >
        {/* biome-ignore lint/a11y/useSemanticElements: This group contains page navigation, not form fields. */}
        <div
          className={clsxLite("flex", vertical ? "w-6 flex-col" : "w-max")}
          role="group"
          aria-label="Page indicators"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setFocused(null);
              center(selected, false);
            }
          }}
        >
          {visible > 0 &&
            Array.from({ length: total }, (_, index) => (
              <Button
                // biome-ignore lint/suspicious/noArrayIndexKey: Page indices are stable identities.
                key={index}
                ref={(node) => {
                  if (node) buttons.current.set(index, node);
                  else buttons.current.delete(index);
                }}
                className={clsxLite(
                  "grid shrink-0 place-items-center rounded-[2px] border-0 bg-transparent p-0 text-inherit hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground",
                  vertical ? "h-3 w-6" : "h-6 w-3",
                )}
                aria-label={getPageLabel(index)}
                aria-current={index === selected ? "page" : undefined}
                data-pip-index={index}
                disabled={disabled}
                tabIndex={
                  index === (focused === null ? selected : clamp(focused))
                    ? 0
                    : -1
                }
                onFocus={() => setFocused(index)}
                onClick={() => select(index)}
              >
                <span
                  className={clsxLite(
                    "rounded-full bg-current",
                    index === selected ? "size-1.5" : "size-1",
                  )}
                />
              </Button>
            ))}
        </div>
      </div>
      {navigation(true, nextButtonVisibility)}
      <output className="sr-only" aria-live="polite" aria-atomic="true">
        {pages === 0
          ? "No pages"
          : `Page ${selected + 1}${pages > 0 ? ` of ${pages}` : ""} selected`}
      </output>
    </nav>
  );
}
