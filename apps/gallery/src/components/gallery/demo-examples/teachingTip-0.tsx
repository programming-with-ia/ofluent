"use client";
import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import {
  TeachingTip,
  TeachingTipContent,
  TeachingTipTrigger,
} from "@ofluent/ui/teaching-tip";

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
        <TeachingTip>
          <TeachingTipTrigger disabled={options.disabled} render={<Button />}>
            Show TeachingTip
          </TeachingTipTrigger>
          <TeachingTipContent
            title="This is the title"
            description="And this is the subtitle"
            icon={<SegoeIcon icon="Refresh" size={20} />}
          />
        </TeachingTip>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="w-[200px] max-md:w-full">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
