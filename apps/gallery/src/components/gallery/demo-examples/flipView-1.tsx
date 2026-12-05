"use client";
import { Button } from "@ofluent/ui/button";
import {
  FlipView,
  type FlipViewApi,
  FlipViewItem,
} from "@ofluent/ui/flip-view";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { useState } from "react";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const cards = [
  {
    title: "Explore",
    icon: "Globe" as const,
    description: "Discover new places and ideas.",
  },
  {
    title: "Create",
    icon: "Edit" as const,
    description: "Bring your next idea to life.",
  },
  {
    title: "Share",
    icon: "Share" as const,
    description: "Share what you create with others.",
  },
];

const config = [
  { type: "toggle", key: "disabled", label: "Disable control", value: false },
  { type: "toggle", key: "rtl", label: "Right to left", value: false },
  {
    type: "select",
    key: "selected",
    label: "Selected item",
    options: cards.map((card, index) => ({
      value: String(index),
      label: card.title,
    })),
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, setOptions, rendered } = useAutoSidebarFields(config);
  const selected = Number(options.selected);
  const [api, setApi] = useState<FlipViewApi>();
  const [message, setMessage] = useState("");
  return (
    <>
      <Showcase.PreviewMain className="flex flex-col items-center gap-4">
        <FlipView
          aria-label="Discover features"
          disabled={options.disabled}
          selectedIndex={selected}
          onSelectedIndexChange={(index) =>
            setOptions((previous) => ({ ...previous, selected: String(index) }))
          }
          dir={options.rtl ? "rtl" : "ltr"}
          setApi={setApi}
          className="h-[230px] border bg-card"
        >
          {cards.map((card) => (
            <FlipViewItem
              key={card.title}
              label={card.title}
              className="flex flex-col items-center justify-center gap-3 px-8 select-none"
            >
              <SegoeIcon icon={card.icon} size={36} />
              <h3 className="text-xl font-semibold">{card.title}</h3>
              <p className="text-sm text-muted-foreground">
                {card.description}
              </p>
              <Button onClick={() => setMessage(`${card.title} selected`)}>
                Try {card.title.toLowerCase()}
              </Button>
            </FlipViewItem>
          ))}
        </FlipView>
        <output className="min-h-5 text-sm" aria-label="Action result">
          {message}
        </output>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}

        <Button onClick={() => api?.scrollTo(0)}>Reset with API</Button>
        <output className="block text-sm">Selected item: {selected + 1}</output>
      </Showcase.PreviewPanel>
    </>
  );
}
