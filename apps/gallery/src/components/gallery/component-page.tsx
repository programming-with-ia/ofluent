"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@ofluent/ui/accordion";
import { Button } from "@ofluent/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ofluent/ui/dropdown-menu";
import { orUndefined } from "@ofluent/ui/lib/utils";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import GithubIcon from "@/components/github-icon";
import { CodeBlock, CopyCodeButton } from "./code-block";

export { CodeBlock } from "./code-block";

import { Pivot, Tabs, TabsContent } from "@ofluent/ui/tabs";
import { apiReferences } from "./api";
import { ApiReferenceSection } from "./api-reference";
import { catalog } from "./catalog";
import { Showcase } from "./demo-helpers";
import { ComponentDemo } from "./demos";
import { InstallationSection, UsageSection } from "./documentation-sections";
import { referenceExamples, referenceWrappers } from "./reference-examples";
import referenceHighlighted from "./reference-highlighted.json";
import referenceSource from "./reference-source.json";

function Example({
  id,
  index,
  title,
}: {
  id: string;
  index: number;
  title: string;
}) {
  const OriginalExample =
    id in referenceExamples
      ? referenceExamples[id as keyof typeof referenceExamples][index]
      : undefined;
  const code =
    referenceSource[id as keyof typeof referenceSource]?.[index] ??
    '<EditableComboBox aria-label="Choose a font" items={["Arial", "Consolas", "Segoe UI"]} />';
  return (
    <section className="mt-7">
      <h2 className="mb-3 text-sm font-medium">
        {formatExampleHeading(title)}.
      </h2>
      <div
        className="reference-example overflow-hidden rounded-lg border border-scheme/15"
        data-reference={orUndefined(Boolean(OriginalExample))}
      >
        <div className="demo-preview flex min-h-[150px] bg-background max-md:flex-col">
          {OriginalExample ? (
            referenceWrappers[id as keyof typeof referenceWrappers]?.[index] ? (
              <Showcase.PreviewMain>
                <OriginalExample />
              </Showcase.PreviewMain>
            ) : (
              <OriginalExample />
            )
          ) : (
            <ComponentDemo id={id} index={index} />
          )}
        </div>
        <Accordion className="min-w-0 [contain:inline-size]">
          <AccordionItem
            value="source"
            className="rounded-none border-0 border-t border-scheme/15"
          >
            <AccordionTrigger>Source code</AccordionTrigger>
            <AccordionContent className="p-0">
              <div className="px-4.5 pt-2 pb-4.5">
                <Tabs defaultValue="tsx">
                  <Pivot.TabsList className="pb-2">
                    <Pivot.TabsTrigger value="tsx">TSX</Pivot.TabsTrigger>
                    <CopyCodeButton code={code} />
                  </Pivot.TabsList>
                  <TabsContent
                    value="tsx"
                    className="no-scrollbar min-w-0 max-h-72 overflow-auto text-sm select-text"
                  >
                    <CodeBlock
                      code={code}
                      copy={false}
                      highlighted={
                        referenceHighlighted[
                          id as keyof typeof referenceHighlighted
                        ]?.[index]
                      }
                    />
                  </TabsContent>
                </Tabs>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
export function DocsHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 -mx-4 bg-card px-4 pt-7 pb-3">
      <h1 className="text-[29px] font-medium">{title}</h1>
      {children}
    </header>
  );
}

export function ComponentPage({ id }: { id: string }) {
  const component = catalog.find((item) => item.id === id);
  if (!component) return null;
  const code =
    referenceSource[id as keyof typeof referenceSource]?.[0] ??
    '<EditableComboBox aria-label="Choose a font" items={["Arial", "Segoe UI"]} />';
  const fileById: Record<string, string> = {
    settingsControls: "settings",
    calendarView: "calendar-view",
    pipsPager: "pips-pager",
    breadcrumbBar: "breadcrumb-bar",
    toggleSplitButton: "toggle-split-button",
    repeatButton: "repeat-button",
    teachingTip: "teaching-tip",
    ratingControl: "rating-control",
    infoBadge: "info-badge",
    infoBar: "info-bar",
    toolTip: "tooltip",
    button: "button",
    checkbox: "checkbox",
    comboBox: "combobox",
    autoSuggestBox: "editable-combobox",
    dialog: "dialog",
    dropDownButton: "dropdown-menu",
    listView: "collection",
    radio: "radio-group",
    switch: "switch",
    table: "collection",
    tabs: "tabs",
    textBox: "line-edit",
    progressBar: "progress-bar",
    progressRing: "progress-ring",
    spinBox: "spin-box",
    toggleButton: "toggle",
    slider: "slider",
    cards: "card",
    popover: "popover",
    accordion: "accordion",
    scrollbar: "scroll-area",
    splitButton: "split-button",
  };
  const rawUsage = "usage" in component ? component.usage : undefined;
  const referenceUsage =
    rawUsage && typeof rawUsage === "object"
      ? (rawUsage as { imports?: string; use?: string })
      : undefined;
  const usageImports =
    id === "comboBox"
      ? 'import { ComboBox } from "@ofluent/ui/combobox";'
      : (referenceUsage?.imports ?? `Import from @ofluent/ui/${fileById[id]}`);
  const usageCode =
    id === "comboBox"
      ? 'const items = [\n  { value: "blue", label: "Blue" },\n  { value: "green", label: "Green" },\n  { value: "red", label: "Red" },\n  { value: "yellow", label: "Yellow" },\n];\n\n<ComboBox aria-label="Colors" options={items} defaultValue="red" />'
      : (referenceUsage?.use ?? code);
  return (
    <article className="gallery-view pt-0 [contain:inline-size]">
      <DocsHeader title={component.title}>
        <DocumentationLinks embla={id === "flipView"} />
      </DocsHeader>
      <p className="mt-1 max-w-4xl text-sm leading-6 text-muted-foreground">
        {component.description}
      </p>
      {component.examples.slice(0, 1).map((example, index) => (
        <Example
          key={example.name}
          id={id}
          index={index}
          title={example.name}
        />
      ))}
      <InstallationSection
        dependency={
          id === "flipView"
            ? "embla-carousel-react"
            : id === "calendarView"
              ? "@base-ui/react @internationalized/date"
              : undefined
        }
      />
      <UsageSection imports={usageImports} usage={usageCode} />
      {component.examples.length > 1 && (
        <section className="mt-8">
          <h2 className="text-xl font-medium">Examples</h2>
          {component.examples.slice(1).map((example, index) => (
            <Example
              key={example.name}
              id={id}
              index={index + 1}
              title={example.name}
            />
          ))}
        </section>
      )}
      {id in apiReferences && (
        <ApiReferenceSection
          reference={apiReferences[id as keyof typeof apiReferences]}
        />
      )}
    </article>
  );
}
export function formatExampleHeading(title: string) {
  const cleaned = title.replace(/^\d+[.\s_-]*/, "");
  return cleaned ? cleaned[0].toUpperCase() + cleaned.slice(1) : title;
}

function DocumentationLinks({ embla = false }: { embla?: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  function showSource() {
    const trigger = document.querySelector<HTMLButtonElement>(
      ".reference-example .fluent-expander-trigger",
    );
    if (trigger?.getAttribute("aria-expanded") === "false") trigger.click();
    trigger?.scrollIntoView({ block: "center", behavior: "smooth" });
  }
  return (
    <div className="mt-3 flex items-center justify-between gap-4">
      <div className="flex gap-1">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="secondary"
                className="group/dropdown h-8 justify-between pt-0 pb-px font-normal"
              />
            }
          >
            <SegoeIcon icon="Document" className="text-[17px]" />
            Documentation
            <SegoeIcon
              icon="ChevronDown"
              className="text-xs transition-transform duration-150 group-hover/dropdown:translate-y-0.5 group-active/dropdown:translate-y-0.5"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuItem
              render={
                <a
                  href={
                    embla
                      ? "https://www.embla-carousel.com/docs/v8/get-started/react"
                      : "https://base-ui.com/react/overview/quick-start"
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {embla ? "Embla Carousel" : "Base UI"}
                </a>
              }
            />
            <DropdownMenuItem render={<a href="#usage">Usage</a>} />
            <DropdownMenuItem
              render={<a href="#api-reference">API reference</a>}
            />
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="secondary"
                className="group/dropdown h-8 justify-between pt-0 pb-px font-normal"
              />
            }
          >
            <GithubIcon className="size-5.5" />
            Source
            <SegoeIcon
              icon="ChevronDown"
              className="text-xs transition-transform duration-150 group-hover/dropdown:translate-y-0.5 group-active/dropdown:translate-y-0.5"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuItem onClick={showSource}>
              Example source
            </DropdownMenuItem>
            <DropdownMenuItem
              render={
                <a
                  href={
                    embla
                      ? "https://github.com/davidjerleke/embla-carousel"
                      : "https://github.com/mui/base-ui"
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  {embla ? "Embla source" : "Base UI source"}
                </a>
              }
            />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Button
        variant={"secondary"}
        size="icon"
        aria-label="Toggle component theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <SegoeIcon icon="Light" className="text-base" />
      </Button>
    </div>
  );
}
