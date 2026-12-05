"use client";
import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import {
  TeachingTip,
  TeachingTipContent,
  TeachingTipTrigger,
} from "@ofluent/ui/teaching-tip";
import { useState } from "react";

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <TeachingTip open={open} onOpenChange={setOpen}>
        <TeachingTipTrigger render={<Button />}>
          Show tip with hero content
        </TeachingTipTrigger>
        <TeachingTipContent
          title="Make it your own"
          description="Find a look that suits you."
          side="bottom"
          closeText="Got it"
          hero={
            <div className="flex h-28 items-center justify-center bg-primary/10 text-primary">
              <SegoeIcon icon="Personalize" size={48} />
            </div>
          }
        >
          Choose an accent color and switch between light and dark appearances
          in Settings.
        </TeachingTipContent>
      </TeachingTip>
    </div>
  );
}
