"use client";

import { EditableComboBox } from "@ofluent/ui/editable-combobox";
import { useHotkey } from "@tanstack/react-hotkeys";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { componentIdByValue, extraComponents, pageHref } from "./catalog";
import reference from "./reference-data.json";

type SearchItem = {
  label: string;
  value: string;
  tags: string[];
  disabled?: boolean;
};

const itemsByPage = new Map<string, SearchItem>();
for (const entry of reference.navigation) {
  if (typeof entry === "string") continue;
  for (const item of entry.nodes ?? [entry]) {
    if (!item.disabled) {
      itemsByPage.set(componentIdByValue[item.value] ?? item.value, item);
    }
  }
}
for (const item of extraComponents) {
  if (!itemsByPage.has(item.id)) {
    itemsByPage.set(item.id, {
      label: item.title,
      value: item.id,
      tags: ["component"],
    });
  }
}
for (const item of reference.searchItems) {
  itemsByPage.set(componentIdByValue[item.value] ?? item.value, item);
}
const searchItems = [...itemsByPage.values()];

export function SidebarSearch({
  onNavigate,
  onRequestFocus,
}: {
  onNavigate: () => void;
  onRequestFocus: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  useHotkey(
    "Mod+K",
    () => {
      onRequestFocus();
      requestAnimationFrame(() => {
        inputRef.current?.focus();
        setOpen(true);
      });
    },
    { ignoreInputs: false, preventDefault: true },
  );

  return (
    <EditableComboBox
      inputRef={inputRef}
      open={open}
      onOpenChange={setOpen}
      indicatorVisible
      aria-label="Search sidebar items"
      placeholder="Search"
      className="w-full"
      items={searchItems}
      value={null}
      getItemKey={(item) => item.value}
      itemToStringLabel={(item) => item.label}
      filter={(item, query) => {
        const text = `${item.label} ${item.tags.join(" ")}`.toLocaleLowerCase();
        return query
          .toLocaleLowerCase()
          .trim()
          .split(/\s+/)
          .every((word) => text.includes(word));
      }}
      onValueChange={(item) => {
        if (!item) return;
        router.push(pageHref(componentIdByValue[item.value] ?? item.value));
        onNavigate();
      }}
    />
  );
}
