"use client";

import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { ChevronRight } from "../icons";
import { clsxLite, orUndefined } from "../lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

const breadcrumbBarButtonClassNames =
  "fluent-breadcrumb-button inline-flex items-center justify-center gap-2 min-w-0 h-8 py-0 px-2 border border-solid border-transparent rounded-[4px] bg-transparent text-inherit no-underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-foreground focus-visible:-outline-offset-2";
const breadcrumbBarOverflowButtonClassNames = clsxLite(
  breadcrumbBarButtonClassNames,
  "fluent-breadcrumb-overflow",
);

export type BreadcrumbBarItem = {
  id: string;
  label: string;
  href?: string;
  icon?: ReactNode;
};

export type BreadcrumbBarProps = Omit<ComponentProps<"nav">, "children"> & {
  items: readonly BreadcrumbBarItem[];
  onItemClick?: (
    item: BreadcrumbBarItem,
    index: number,
    event: MouseEvent<HTMLElement>,
  ) => void;
  overflowLabel?: string;
};

/** Collapses leading ancestors to fit, always preserving the current location. */
export function BreadcrumbBar({
  items,
  onItemClick,
  overflowLabel = "Show previous locations",
  className,
  "aria-label": label = "Breadcrumb",
  ...props
}: BreadcrumbBarProps) {
  const containerRef = useRef<HTMLOListElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [hiddenCount, setHiddenCount] = useState(0);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;
    const update = () => {
      const widths = Array.from(
        measure.children,
        (child) => child.getBoundingClientRect().width,
      );
      const overflowWidth = widths.pop() ?? 0;
      let total = widths.reduce((sum, width) => sum + width, 0);
      let count = 0;
      while (
        count < items.length - 1 &&
        total + (count ? overflowWidth : 0) > container.clientWidth
      ) {
        total -= widths[count] ?? 0;
        count += 1;
      }
      setHiddenCount(count);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(measure);
    return () => observer.disconnect();
  }, [items]);

  const collapsed = Math.min(hiddenCount, Math.max(0, items.length - 1));
  const content = (item: BreadcrumbBarItem) => (
    <>
      {item.icon && <span aria-hidden="true">{item.icon}</span>}
      <span className="truncate">{item.label}</span>
    </>
  );
  const separator = (
    <ChevronRight className="fluent-breadcrumb-separator" size={10} />
  );

  return (
    <nav
      {...props}
      aria-label={label}
      data-slot="breadcrumb-bar"
      className={clsxLite("fluent-breadcrumb-bar", className)}
    >
      <ol ref={containerRef} className="fluent-breadcrumb-list">
        {collapsed > 0 && (
          <li className="fluent-breadcrumb-item">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={overflowLabel}
                className={breadcrumbBarOverflowButtonClassNames}
              >
                <span aria-hidden="true">…</span>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {items.slice(0, collapsed).map((item, index) => (
                  <DropdownMenuItem
                    key={item.id}
                    label={item.label}
                    render={
                      item.href ? (
                        <a href={item.href}>{item.label}</a>
                      ) : undefined
                    }
                    onClick={(event) => onItemClick?.(item, index, event)}
                  >
                    {content(item)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {separator}
          </li>
        )}
        {items.slice(collapsed).map((item, offset) => {
          const index = collapsed + offset;
          const current = index === items.length - 1;
          return (
            <li
              key={item.id}
              className="fluent-breadcrumb-item"
              data-current={orUndefined(current)}
            >
              {current ? (
                <span
                  aria-current="page"
                  className={breadcrumbBarButtonClassNames}
                  title={item.label}
                >
                  {content(item)}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  className={breadcrumbBarButtonClassNames}
                  onClick={(event) => onItemClick?.(item, index, event)}
                >
                  {content(item)}
                </a>
              ) : (
                <button
                  type="button"
                  className={breadcrumbBarButtonClassNames}
                  onClick={(event) => onItemClick?.(item, index, event)}
                >
                  {content(item)}
                </button>
              )}
              {!current && separator}
            </li>
          );
        })}
      </ol>
      {/* Noninteractive copies measure the complete path independently of overflow. */}
      <div aria-hidden="true" className="fluent-breadcrumb-measure-clip">
        <div ref={measureRef} className="fluent-breadcrumb-measure">
          {items.map((item, index) => (
            <span
              key={item.id}
              className="fluent-breadcrumb-item"
              data-current={orUndefined(index === items.length - 1)}
            >
              <span className={breadcrumbBarButtonClassNames}>
                {content(item)}
              </span>
              {index < items.length - 1 && separator}
            </span>
          ))}
          <span className="fluent-breadcrumb-item">
            <span className={breadcrumbBarOverflowButtonClassNames}>…</span>
            {separator}
          </span>
        </div>
      </div>
    </nav>
  );
}
