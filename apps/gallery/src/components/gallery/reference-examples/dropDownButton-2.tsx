"use client";

import { Button } from "@ofluent/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ofluent/ui/dropdown-menu";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";

export default function Demo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="secondary"
            className="group/dropdown justify-between"
          />
        }
      >
        <SegoeIcon className="pb-px text-lg leading-2" icon="Mail" />
        <SegoeIcon
          icon="ChevronDown"
          className="text-xs transition-transform duration-150 group-hover/dropdown:translate-y-0.5 group-active/dropdown:translate-y-0.5"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <SegoeIcon className="pb-px text-[17px] leading-2" icon="SendFill" />
          <span className="-mt-px">Send</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SegoeIcon className="pb-px text-[17px] leading-2" icon="MailReply" />
          <span className="-mt-px">Reply</span>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <SegoeIcon
            className="pb-px text-[17px] leading-2"
            icon="MailReplyAll"
          />
          <span className="-mt-px">Reply All</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
