"use client";

import { Button } from "@ofluent/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ofluent/ui/dropdown-menu";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  {
    type: "toggle",
    value: false,
    key: "disable",
    label: "Disable button",
  },
  {
    type: "select",
    key: "size",
    label: "Size",
    options: [
      {
        label: "default",
        value: "default",
      },
      {
        label: "Large",
        value: "lg",
      },
      {
        label: "Small",
        value: "sm",
      },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain>
        <DropdownMenu>
          <DropdownMenuTrigger
            disabled={options.disable}
            render={
              <Button
                size={options.size}
                variant="secondary"
                className="group/dropdown justify-between"
              />
            }
          >
            Email
            <SegoeIcon
              icon="ChevronDown"
              className="text-xs transition-transform duration-150 group-hover/dropdown:translate-y-0.5 group-active/dropdown:translate-y-0.5"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-28">
            <DropdownMenuItem>Send</DropdownMenuItem>
            <DropdownMenuItem>Reply</DropdownMenuItem>
            <DropdownMenuItem>Reply All</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
