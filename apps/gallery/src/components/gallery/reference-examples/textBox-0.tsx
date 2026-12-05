"use client";

import { LineEdit } from "@ofluent/ui/line-edit";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  return (
    <Showcase.PreviewMain>
      <label className="flex w-fit flex-col gap-1.5">
        <span className="text-sm -mt-0.5">Enter your name:</span>
        <LineEdit placeholder="Name" />
      </label>
    </Showcase.PreviewMain>
  );
}
