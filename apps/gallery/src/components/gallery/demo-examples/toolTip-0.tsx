"use client";
import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@ofluent/ui/tooltip";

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
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <TooltipProvider>
          <div className="flex flex-wrap items-center gap-4">
            {(["top", "bottom", "left", "right"] as const).map((side) => (
              <Tooltip key={side} disabled={options.disabled}>
                <TooltipTrigger render={<Button variant={"secondary"} disabled={options.disabled} />}>
                  {side[0].toUpperCase() + side.slice(1)}
                </TooltipTrigger>
                <TooltipContent side={side}>
                  A helpful description
                </TooltipContent>
              </Tooltip>
            ))}
            <Tooltip disabled={options.disabled}>
              <TooltipTrigger
                render={
                  <Button
                    size="icon"
                    aria-label="Save document"
                    disabled={options.disabled}
                    variant={"secondary"}
                  />
                }
              >
                <SegoeIcon icon="Save" />
              </TooltipTrigger>
              <TooltipContent>Save your document (Ctrl+S)</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
