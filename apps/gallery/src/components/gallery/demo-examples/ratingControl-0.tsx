"use client";
import { RatingControl } from "@ofluent/ui/rating-control";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  {
    type: "toggle",
    key: "clearEnabled",
    label: "Is Clear Enabled",
    value: false,
  },
  { type: "toggle", key: "readOnly", label: "Is Read Only", value: false },
  { type: "toggle", key: "enabled", label: "Is Enabled", value: true },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [value, setValue] = useState<number | null>(null);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[150px] flex-col items-start justify-start gap-4">
        <RatingControl
          label="Simple rating"
          value={value}
          onValueChange={setValue}
          clearEnabled={options.clearEnabled}
          readOnly={options.readOnly}
          disabled={!options.enabled}
          caption={value === null ? "312 ratings" : "Your rating"}
        />
        <output className="text-sm">
          {value === null ? "No rating" : `Rating: ${value}`}
        </output>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered[0]}
        <p className="text-sm text-muted-foreground">
          Click your selected rating again or press Delete to clear it.
        </p>
        {rendered.slice(1)}
      </Showcase.PreviewPanel>
    </div>
  );
}
