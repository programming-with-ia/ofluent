"use client";

import { ToggleSplitButton } from "@ofluent/ui/toggle-split-button";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "disabled", label: "Disable control", value: false },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [color, setColor] = useState("Yellow");
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <div className="space-y-4">
          <ToggleSplitButton
            disabled={options.disabled}
            menuLabel="Highlight color"
            actions={[
              { label: "Yellow", onClick: () => setColor("Yellow") },
              { label: "Green", onClick: () => setColor("Green") },
              {
                label: "Blue",
                onClick: () => setColor("Blue"),
                disabled: true,
              },
            ]}
          >
            Highlight
          </ToggleSplitButton>
          <p className="text-sm">
            Toggle highlighting, or choose a color from the menu.
          </p>
          <output className="block text-sm" aria-live="polite">
            Highlight color: {color}
          </output>
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
