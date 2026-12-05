"use client";
import { InfoBar } from "@ofluent/ui/info-bar";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "open", label: "Is Open", value: true },
  {
    type: "select",
    key: "severity",
    label: "Severity",
    options: [
      { value: "informational", label: "Informational" },
      { value: "success", label: "Success" },
      { value: "warning", label: "Warning" },
      { value: "error", label: "Error" },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, setOptions, rendered } = useAutoSidebarFields(config);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[150px] items-center">
        <InfoBar
          title="Title"
          message="Essential app message for your users to be informed of, acknowledge, or take action on."
          severity={options.severity}
          open={options.open}
          onOpenChange={(open) =>
            setOptions((previous) => ({ ...previous, open }))
          }
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </div>
  );
}
