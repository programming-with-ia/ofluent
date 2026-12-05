"use client";
import {
  createElement,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { listItemBaseClassNames } from "../lib/component-class-names";
import { SelectionModel } from "../lib/selection-model";
import { cn, orUndefined } from "../lib/utils";

export function useList({
  maxLength,
  selectionMode = "auto",
  smoothScrolling = false,
}: {
  maxLength: number;
  selectionMode?: "auto" | "multi" | "single";
  smoothScrolling?: boolean;
}) {
  const model = useMemo(() => new SelectionModel(), []);
  const items = useRef(
    new Map<number, { value: string | number; element: HTMLElement | null }>(),
  );
  const config = useRef({ maxLength, selectionMode, smoothScrolling });
  config.current = { maxLength, selectionMode, smoothScrolling };
  useEffect(() => {
    const changed = ({ current }: { current: number[] }) => {
      for (const [index, item] of items.current) {
        const selected = orUndefined(current.includes(index));
        if (selected) item.element?.setAttribute("aria-selected", "true");
        else item.element?.removeAttribute("aria-selected");
      }
      const cursor = model.cursorIndex;
      if (cursor !== null)
        items.current.get(cursor)?.element?.scrollIntoView({
          block: "nearest",
          behavior: config.current.smoothScrolling ? "smooth" : "instant",
        });
    };
    model.onSelectionChange.connect(changed);
    return () => model.onSelectionChange.disconnect(changed);
  }, [model]);
  function regItem(index: number, value: string | number) {
    const existing = items.current.get(index);
    items.current.set(index, { value, element: existing?.element ?? null });
    return {
      ref: (element: HTMLElement | null) => {
        const item = items.current.get(index);
        if (item) item.element = element;
      },
      onClick: (event: MouseEvent<HTMLElement>) => {
        event.currentTarget
          .closest<HTMLElement>("[data-reference-list-container]")
          ?.focus();
        model.select(
          index,
          selectionMode !== "single" && event.shiftKey,
          selectionMode === "multi" ||
            (selectionMode !== "single" && (event.ctrlKey || event.metaKey)),
        );
      },
    };
  }
  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const configValue = config.current;
    if (!configValue.maxLength) return;
    if (["ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      const next =
        ((model.cursorIndex ?? 0) + delta + configValue.maxLength) %
        configValue.maxLength;
      model.select(
        next,
        false,
        configValue.selectionMode !== "single" && event.shiftKey,
      );
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      model.select(event.key === "Home" ? 0 : configValue.maxLength - 1);
    } else if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "a" &&
      configValue.selectionMode !== "single"
    ) {
      event.preventDefault();
      model.selectRange(0, configValue.maxLength - 1, "replace");
    }
  }
  return {
    regItem,
    forContainer: {
      tabIndex: 0,
      onKeyDown,
      "data-reference-list-container": true,
    },
    onSelectionChange: model.onSelectionChange,
    getSelectedValues: () =>
      model
        .getSelectedIndexes()
        .map((index) => items.current.get(index)?.value),
    clear: () => model.clear(),
  };
}
export function List({
  As = "div",
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { As?: "div" | "table" }) {
  return createElement(As, {
    ...props,
    role: As === "table" ? undefined : "listbox",
    "aria-label": As === "table" ? undefined : "People",
    className: cn("reference-list flex flex-col gap-1 outline-none", className),
  });
}
export function ListItem({
  As = "div",
  reg,
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & {
  As?: "div" | "tr";
  reg: ReturnType<ReturnType<typeof useList>["regItem"]>;
}) {
  return createElement(
    As,
    {
      ...props,
      ...reg,
      role: As === "tr" ? undefined : "option",
      tabIndex: -1,
      className: cn(
        listItemBaseClassNames,
        "transition-none inline-flex min-h-[34px] max-h-[34px] items-center justify-start rounded-sm px-3 font-normal hover:not-data-disabled:not-aria-selected:bg-foreground/6 aria-selected:bg-foreground/6",
        className,
      ),
    },
    children,
  );
}
