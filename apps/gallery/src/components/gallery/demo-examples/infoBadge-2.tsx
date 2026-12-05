"use client";
import { Button } from "@ofluent/ui/button";
import { InfoBadge } from "@ofluent/ui/info-badge";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { useState } from "react";

export default function Demo() {
  const [unread, setUnread] = useState(3);
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="flex w-full flex-col items-start gap-5">
        <Button
          variant="subtle"
          className="gap-3"
          onClick={() => setUnread(0)}
          aria-label={`Inbox, ${unread} unread messages. Mark all as read`}
        >
          <SegoeIcon icon="Mail" size={16} />
          Inbox
          {unread > 0 && <InfoBadge value={unread} />}
        </Button>
        <div className="flex flex-wrap gap-3">
          <Button variant={"secondary"} onClick={() => setUnread((count) => count + 1)}>
            Receive message
          </Button>
          <Button variant={"secondary"} onClick={() => setUnread(0)} disabled={unread === 0}>
            Mark all as read
          </Button>
        </div>
        <output className="text-sm text-muted-foreground">
          {unread} unread messages
        </output>
      </div>
    </div>
  );
}
