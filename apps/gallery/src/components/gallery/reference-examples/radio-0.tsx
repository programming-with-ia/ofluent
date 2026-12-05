"use client";

import { RadioGroup, RadioGroupItemPlus } from "@ofluent/ui/radio-group";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  {
    type: "select",
    key: "size",
    label: "Size",
    defaultValue: "md",
    options: [
      { label: "Small", value: "sm" },
      { label: "Medium", value: "md" },
      { label: "Large", value: "lg" },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain className="flex flex-col gap-4">
        <RadioGroup className="w-fit" onValueChange={(v) => console.log(v)}>
          {[1, 2, 3, 4].map((option) => (
            <RadioGroupItemPlus
              key={option}
              value={`option-${option}`}
              indicatorProps={{
                size: options.size,
                disabled: option === 4,
              }}
            >
              Option {option}
            </RadioGroupItemPlus>
          ))}
        </RadioGroup>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
