"use client";

import { Button } from "@ofluent/ui/button";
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
  const [pressed, setPressed] = useState(true);
  const [mode, setMode] = useState("All activity");
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <ToggleSplitButton
              pressed={pressed}
              onPressedChange={setPressed}
              disabled={options.disabled}
              menuLabel="Notification options"
              actions={[
                {
                  label: "All activity",
                  onClick: () => setMode("All activity"),
                },
                {
                  label: "Mentions only",
                  onClick: () => setMode("Mentions only"),
                },
              ]}
            >
              Notifications
            </ToggleSplitButton>
            <Button
              disabled={options.disabled}
              onClick={() => setPressed(false)}
            >
              Turn off notifications
            </Button>
          </div>
          <output className="block text-sm" aria-live="polite">
            Notifications {pressed ? "on" : "off"}: {mode}
          </output>
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
