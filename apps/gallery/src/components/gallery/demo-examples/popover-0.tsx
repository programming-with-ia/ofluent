"use client";
import { Button } from "@ofluent/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@ofluent/ui/popover";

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
        <Popover>
          <PopoverTrigger disabled={options.disabled} render={<Button variant={"secondary"} />}>
            Open flyout
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle className="font-medium -mt-0.5">Fluent flyout</PopoverTitle>
            <PopoverDescription className="mt-1.5 text-sm text-muted-foreground">
              A lightweight surface for additional information, anchored to its
              trigger.
            </PopoverDescription>
          </PopoverContent>
        </Popover>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
