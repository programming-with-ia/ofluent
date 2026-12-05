"use client";
import { Button } from "@ofluent/ui/button";
import {
  TeachingTip,
  TeachingTipClose,
  TeachingTipContent,
  TeachingTipTrigger,
} from "@ofluent/ui/teaching-tip";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  {
    type: "toggle",
    key: "lightDismiss",
    label: "Is Light Dismiss Enabled",
    value: true,
  },
  { type: "toggle", key: "showPointer", label: "Show Pointer", value: true },
  {
    type: "select",
    key: "side",
    label: "Preferred placement",
    options: [
      { value: "top", label: "Top" },
      { value: "bottom", label: "Bottom" },
      { value: "left", label: "Left" },
      { value: "right", label: "Right" },
    ],
    defaultValue: "bottom",
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  const [acknowledged, setAcknowledged] = useState(false);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[200px] flex-col items-center justify-center gap-4">
        <TeachingTip lightDismiss={options.lightDismiss}>
          <TeachingTipTrigger render={<Button />}>
            Show tip with actions
          </TeachingTipTrigger>
          <TeachingTipContent
            title="Discover a new feature"
            description="Keep your favorite items close at hand by pinning them."
            side={options.side}
            showPointer={options.showPointer}
            closeText="Maybe later"
            action={
              <TeachingTipClose
                render={<Button variant="primary" />}
                onClick={() => setAcknowledged(true)}
              >
                Try it
              </TeachingTipClose>
            }
          />
        </TeachingTip>
        {acknowledged && <output className="text-sm">Feature tried.</output>}
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </div>
  );
}
