"use client";

import { Checkbox } from "@ofluent/ui/checkbox";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

export const config = [
  {
    type: "toggle",
    value: false,
    key: "disable",
    label: "Disabled",
  },
  {
    type: "toggle",
    value: false,
    key: "checked",
    label: "Checked",
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain className="flex flex-col gap-4">
        <span className="text-foreground text-sm">
          currently only 2 states, group not supported.
        </span>
        <Checkbox
          label="Show Password"
          disabled={options.disable}
          onCheckedChange={(checked) => console.log(checked)}
        />
        <Checkbox
          label="Controled"
          checked={options.checked}
          onCheckedChange={(checked) => console.log(checked)}
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
