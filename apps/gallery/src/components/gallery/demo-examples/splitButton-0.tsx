"use client";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { SplitButton } from "@ofluent/ui/split-button";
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
  const [action, setAction] = useState("");
  const actions = [
    { label: "Save as…", onClick: () => setAction("Saved a copy") },
    { label: "Export", onClick: () => setAction("Exported") },
    { label: "Print", onClick: () => setAction("Printed"), disabled: true },
  ];
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <SplitButton
              disabled={options.disabled}
              onClick={() => setAction("Saved")}
              actions={actions}
              menuLabel="More save actions"
            >
              Save
            </SplitButton>
            <SplitButton
              variant="primary"
              disabled={options.disabled}
              onClick={() => setAction("Saved")}
              actions={actions}
              menuLabel="More primary save actions"
            >
              <SegoeIcon icon="Save" />
              Save
            </SplitButton>
            <SplitButton
              size="icon"
              aria-label="Save document"
              disabled={options.disabled}
              onClick={() => setAction("Saved")}
              actions={actions}
              menuLabel="More document actions"
            >
              <SegoeIcon icon="Save" />
            </SplitButton>
          </div>
          <output className="block text-sm" aria-live="polite">
            {action || "Choose an action"}
          </output>
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
