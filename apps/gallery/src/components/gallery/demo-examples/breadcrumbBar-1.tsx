"use client";
import { BreadcrumbBar } from "@ofluent/ui/breadcrumb-bar";
import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { Slider } from "@ofluent/ui/slider";
import { useState } from "react";

import { type AutoSidebarFields, useAutoSidebarFields } from "../demo-helpers";

const folders = [
  { id: "home", label: "Home", icon: <SegoeIcon icon="Home" /> },
  { id: "documents", label: "Documents" },
  { id: "projects", label: "Projects" },
  { id: "ofluent", label: "OFluent" },
  { id: "design", label: "Design resources" },
  { id: "icons", label: "Icons" },
];

const config = [
  { type: "toggle", key: "rtl", label: "Right-to-left", value: false },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [items, setItems] = useState(folders);
  const [width, setWidth] = useState(320);
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="min-w-0 w-full space-y-6">
        <div style={{ width, maxWidth: "100%" }}>
          <BreadcrumbBar
            aria-label="Folder path"
            dir={options.rtl ? "rtl" : "ltr"}
            items={items}
            onItemClick={(_, index) => setItems(items.slice(0, index + 1))}
          />
        </div>
        <output className="block text-sm text-muted-foreground">
          Current folder: {items.at(-1)?.label}
        </output>
        <div className="flex flex-wrap items-center gap-6">
          <div className="w-48 space-y-2">
            <p className="text-sm">Available width: {width}px</p>
            <Slider
              label="Breadcrumb width"
              min={120}
              max={800}
              step={20}
              value={width}
              onValueChange={setWidth}
            />
          </div>
          {rendered}
          <Button onClick={() => setItems(folders)}>Reset path</Button>
        </div>
      </div>
    </div>
  );
}
