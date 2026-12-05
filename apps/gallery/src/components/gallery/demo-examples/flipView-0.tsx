"use client";
import { FlipView, FlipViewItem } from "@ofluent/ui/flip-view";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "disabled", label: "Disable control", value: false },
  { type: "toggle", key: "loop", label: "Loop", value: false },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain>
        <FlipView
          aria-label="Landscape photos"
          disabled={options.disabled}
          loop={options.loop}
        >
          {["cliff", "grapes", "rainier", "sunset", "valley"].map((name) => (
            <FlipViewItem key={name} label={name}>
              <img
                src={`/SampleMedia/${name}.jpg`}
                alt={name}
                draggable={false}
              />
            </FlipViewItem>
          ))}
        </FlipView>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
