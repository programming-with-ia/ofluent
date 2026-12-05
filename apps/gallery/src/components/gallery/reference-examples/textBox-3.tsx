"use client";

import { Textarea } from "@ofluent/ui/textarea";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  return (
    <Showcase.PreviewMain>
      <label className="flex w-80 max-w-full flex-col gap-1.5">
        <span className="text-sm">Notes</span>
        <Textarea placeholder="Write your notes here..." rows={4} />
      </label>
    </Showcase.PreviewMain>
  );
}
