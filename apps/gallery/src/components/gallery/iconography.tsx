"use client";

import { Button } from "@ofluent/ui/button";
import { ClearBtn, LineEdit } from "@ofluent/ui/line-edit";
import { ScrollArea } from "@ofluent/ui/scroll-area";
import { SegoeIcon, type SegoeIconName } from "@ofluent/ui/segoe-icon";
import { useRef, useState } from "react";
import { DocsHeader } from "./component-page";
import { Showcase } from "./demo-helpers";
import icons from "./icon-data.json";

export function Iconography() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(icons[0]);
  const [status, setStatus] = useState("");
  const resultsPanel = useRef<HTMLDivElement>(null);
  function filterIcons(value: string) {
    const terms = value
      .trim()
      .toLowerCase()
      .replace(/^u\+|^\\u/, "")
      .split(/\s+/);
    return icons.filter((icon) => {
      const text =
        `${icon.name} ${icon.code} ${icon.tags.join(" ")}`.toLowerCase();
      return terms.every((term) => text.includes(term));
    });
  }
  const results = filterIcons(search);
  const code = `<SegoeIcon icon="${selected.name}" />`;
  function updateSearch(value: string) {
    setSearch(value);
    const first = filterIcons(value)[0];
    if (first) setSelected(first);
    setStatus("");
    resultsPanel.current
      ?.querySelector("[data-slot=scroll-area-viewport]")
      ?.scrollTo({ top: 0 });
  }
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(`${label} copied.`);
    } catch {
      setStatus("Copy failed. Select the text below and copy it manually.");
    }
  }
  return (
    <article className="gallery-view flex h-full min-h-0 flex-col overflow-hidden pt-0 [&>header]:shrink-0">
      <DocsHeader title="Iconography" />
      <LineEdit
        aria-label="Search icons"
        placeholder="Search icons by name, code, or tags"
        value={search}
        onValueChange={updateSearch}
        toolBtns={
          <>
            <ClearBtn />
            <SegoeIcon icon="Search" size={14} className="mx-2 shrink-0" />
          </>
        }
        pClassName="mt-4 mb-2 w-full max-w-80 shrink-0"
      />
      <div className="grid min-h-0 min-w-0 flex-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] overflow-hidden reference-example rounded-lg border border-scheme/15 lg:grid-cols-[minmax(0,1fr)_334px] lg:grid-rows-1">
        <Showcase.PreviewMain
          ref={resultsPanel}
          role="region"
          aria-label="Icon results"
          className="min-h-0 p-0"
        >
          <ScrollArea className="h-full" viewportClassName="px-2 py-3">
            <output className="sr-only">
              {results.length.toLocaleString("en-US")} icons found
            </output>
            <div className="grid grid-cols-[repeat(auto-fill,96px)] content-start gap-2">
              {results.map((icon) => (
                <button
                  key={icon.name}
                  type="button"
                  title={icon.name}
                  aria-label={icon.name}
                  aria-pressed={selected.name === icon.name}
                  className="relative inline-flex justify-center items-center size-24 flex-col gap-0 rounded-lg border border-scheme/25 transition-none aria-pressed:ring-2 aria-pressed:ring-primary aria-pressed:ring-inset bg-foreground/4 text-foreground hover:bg-foreground/8 active:bg-foreground/7 outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  onClick={() => {
                    setSelected(icon);
                    setStatus("");
                  }}
                >
                  <SegoeIcon
                    icon={icon.name as SegoeIconName}
                    size={28}
                    className="-translate-y-2"
                  />
                  <span className="absolute inset-x-2 bottom-2 truncate text-center text-xs text-black/62 dark:text-white/77">
                    {icon.name}
                  </span>
                </button>
              ))}
            </div>
            {results.length === 0 && (
              <p className="py-12 text-center text-sm">
                No icons match your search. Try another name or tag.
              </p>
            )}
          </ScrollArea>
        </Showcase.PreviewMain>
        <Showcase.PreviewPanel
          role="region"
          aria-label="Selected icon"
          className="min-h-0 min-w-0 p-0 max-lg:border-t max-lg:border-l-0"
        >
          <ScrollArea className="h-full" viewportClassName="p-4">
            <Button
              aria-label="Copy glyph"
              title="Copy glyph"
              variant="default"
              className="mb-6 rounded-lg p-2"
              onClick={() =>
                copy(
                  String.fromCodePoint(Number.parseInt(selected.code, 16)),
                  "Glyph",
                )
              }
            >
              <SegoeIcon icon={selected.name as SegoeIconName} size={48} />
            </Button>
            <h2 className="sr-only">{selected.name}</h2>
            {[
              ["Icon name", selected.name, "Copy icon name", "Icon name"],
              [
                "Text glyph",
                `&#x${selected.code};`,
                "Copy text glyph",
                "Text glyph",
              ],
              [
                "Code glyph",
                `\\u${selected.code.toLowerCase()}`,
                "Copy Unicode",
                "Unicode",
              ],
              ["SegoeIcon JSX", code, "Copy JSX", "JSX"],
              [
                "Import",
                'import { SegoeIcon } from "@ofluent/ui/segoe-icon";',
                "Copy import",
                "Import",
              ],
            ].map(([label, value, action, message]) => (
              <div key={label} className="mb-2 space-y-0.5">
                <p className="text-xs text-black/62 dark:text-white/77">
                  {label}
                </p>
                <div className="flex min-h-8 items-start gap-2 border border-transparent">
                  <code className="min-w-0 flex-1 self-center whitespace-pre-wrap break-all text-xs select-text">
                    {value}
                  </code>
                  <Button
                    variant="default"
                    size="icon"
                    aria-label={action}
                    title={action}
                    onClick={() => copy(value, message)}
                  >
                    <SegoeIcon icon="Copy" size={14} />
                  </Button>
                </div>
              </div>
            ))}
            <p className="mt-4 mb-2 text-xs text-black/62 dark:text-white/77">
              Tags
            </p>
            <div className="flex flex-wrap gap-1">
              {selected.tags.map((tag) => (
                <Button
                  key={tag}
                  type="button"
                  className="min-h-6 rounded-[12px] border-black/6 bg-white/70 px-2 py-0.5 text-xs text-black/62 hover:bg-black/4 active:bg-black/2 dark:border-black/10 dark:bg-white/5 dark:text-white/77 dark:hover:bg-white/6 dark:active:bg-white/4"
                  onClick={() => updateSearch(tag)}
                >
                  {tag}
                </Button>
              ))}
              {selected.tags.length === 0 && (
                <p className="text-sm">No tags available.</p>
              )}
            </div>
            <output className="mt-3 block text-xs" aria-live="polite">
              {status}
            </output>
          </ScrollArea>
        </Showcase.PreviewPanel>
      </div>
    </article>
  );
}
