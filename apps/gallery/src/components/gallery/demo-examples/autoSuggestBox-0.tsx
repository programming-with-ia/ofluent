"use client";
import { EditableComboBox } from "@ofluent/ui/editable-combobox";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "disabled", label: "Disable control", value: false },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain className="flex min-h-[150px] flex-wrap items-center gap-4 px-6 py-7">
        <EditableComboBox
          aria-label="Choose a font"
          items={[
            "Arial",
            "Calibri",
            "Cambria",
            "Consolas",
            "Segoe UI",
            "Times New Roman",
          ]}
          defaultValue="Segoe UI"
          disabled={options.disabled}
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
