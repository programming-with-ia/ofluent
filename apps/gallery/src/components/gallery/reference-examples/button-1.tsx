"use client";

import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";

export default function Demo() {
  return (
    <div className="flex w-fit flex-col items-start gap-2">
      <Button variant={"secondary"}>Standard/Secondary button</Button>
      <Button variant={"default"}>Primary button</Button>
      <Button variant={"hyperlink"}>Hyperlink</Button>
      <Button variant={"ghost"}>Ghost</Button>
      <Button variant={"secondary"} size={"sm"}>
        <SegoeIcon icon="Copy" /> Copy
      </Button>
      <Button variant={"secondary"} size={"sm"}>
        <SegoeIcon icon="Copy" />
      </Button>
      <Button variant={"ghost"} size={"sm"}>
        <SegoeIcon icon="Copy" />
      </Button>
      <Button extraVariants="pill">Pill button</Button>
    </div>
  );
}
