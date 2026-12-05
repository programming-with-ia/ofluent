"use client";
import { InfoBadge } from "@ofluent/ui/info-badge";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { SpinBox } from "@ofluent/ui/spin-box";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "visible", label: "Is Visible", value: true },
  {
    type: "select",
    key: "variant",
    label: "Badge type",
    options: [
      { value: "dot", label: "Dot" },
      { value: "icon", label: "Icon" },
      { value: "number", label: "Number" },
    ],
    defaultValue: "number",
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [value, setValue] = useState<number | null>(7);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[150px] items-center justify-center">
        {options.visible && (
          <InfoBadge
            value={options.variant === "number" ? (value ?? 0) : undefined}
            icon={
              options.variant === "icon" ? (
                <SegoeIcon icon="Accept" size={10} />
              ) : undefined
            }
            label={
              options.variant === "number"
                ? `${value ?? 0} unread messages`
                : "New activity"
            }
          />
        )}
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
        <div className="w-full space-y-2 text-sm">
          <span className="block">Value</span>
          <SpinBox
            label="Badge value"
            min={0}
            max={9999}
            step={1}
            value={value}
            onValueChange={setValue}
            disabled={options.variant !== "number"}
          />
        </div>
      </Showcase.PreviewPanel>
    </div>
  );
}
