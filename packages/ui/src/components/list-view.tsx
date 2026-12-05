"use client";
import { type ReactNode, useId, useRef, useState } from "react";
import { listItemBaseClassNames } from "../lib/component-class-names";
import { clsxLite, cn, orUndefined } from "../lib/utils";

export function ListView<T>({
  items,
  renderItem,
  getKey,
  label,
  multiple = false,
  selectionMode = multiple ? "auto" : "single",
  smoothScrolling = false,
  className,
  onSelectionChange,
}: {
  items: T[];
  renderItem: (item: T) => ReactNode;
  getKey: (item: T) => string;
  label: string;
  multiple?: boolean;
  selectionMode?: "auto" | "multi" | "single";
  smoothScrolling?: boolean;
  className?: string;
  onSelectionChange?: (keys: string[]) => void;
}) {
  const id = useId();
  const allowsMultiple = selectionMode !== "single";
  const [selected, setSelected] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const anchor = useRef(0);
  function select(index: number, extend = false, toggle = false) {
    const key = getKey(items[index]);
    const next =
      allowsMultiple && extend
        ? items
            .slice(
              Math.min(anchor.current, index),
              Math.max(anchor.current, index) + 1,
            )
            .map(getKey)
        : allowsMultiple && (toggle || selectionMode === "multi")
          ? selected.includes(key)
            ? selected.filter((k) => k !== key)
            : [...selected, key]
          : [key];
    if (!extend) anchor.current = index;
    setActive(index);
    setSelected(next);
    onSelectionChange?.(next);
  }
  return (
    <div
      role="listbox"
      tabIndex={0}
      aria-label={label}
      aria-multiselectable={allowsMultiple}
      aria-activedescendant={items.length ? `${id}-${active}` : undefined}
      className={cn(
        "max-h-80 overflow-auto rounded border p-1 outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
      onKeyDown={(event) => {
        if (!items.length) return;
        let next = active;
        if (event.key === "ArrowDown")
          next = Math.min(items.length - 1, active + 1);
        else if (event.key === "ArrowUp") next = Math.max(0, active - 1);
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = items.length - 1;
        else if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          select(active, event.shiftKey, allowsMultiple);
          return;
        } else if (
          allowsMultiple &&
          (event.ctrlKey || event.metaKey) &&
          event.key === "a"
        ) {
          event.preventDefault();
          const keys = items.map(getKey);
          setSelected(keys);
          onSelectionChange?.(keys);
          return;
        } else return;
        event.preventDefault();
        if (event.ctrlKey || event.metaKey) setActive(next);
        else select(next, event.shiftKey);
        document.getElementById(`${id}-${next}`)?.scrollIntoView({
          block: "nearest",
          behavior: smoothScrolling ? "smooth" : "instant",
        });
      }}
    >
      {items.map((item, index) => (
        <div
          role="option"
          aria-selected={orUndefined(selected.includes(getKey(item)))}
          id={`${id}-${index}`}
          key={getKey(item)}
          tabIndex={-1}
          onClick={(event) => {
            event.currentTarget.parentElement?.focus();
            select(index, event.shiftKey, event.ctrlKey || event.metaKey);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") select(index);
          }}
          className={clsxLite(
            listItemBaseClassNames,
            "px-3 py-2",
            index === active && "outline-offset-[-2px]",
          )}
        >
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
}
