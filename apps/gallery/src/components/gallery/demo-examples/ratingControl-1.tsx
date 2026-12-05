"use client";
import { RatingControl } from "@ofluent/ui/rating-control";
import { Slider } from "@ofluent/ui/slider";
import { useState } from "react";

import { Showcase } from "../demo-helpers";

export default function Demo() {
  const [placeholder, setPlaceholder] = useState(2.5);
  const [value, setValue] = useState<number | null>(null);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[150px] items-center">
        <RatingControl
          label="Rating with placeholder"
          value={value}
          onValueChange={setValue}
          placeholderValue={placeholder}
          caption={value === null ? "Average rating" : "Your rating"}
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex w-[240px] flex-col items-start gap-4 max-md:w-full">
        <Slider
          label="Placeholder value"
          min={0}
          max={5}
          step={0.5}
          value={placeholder}
          onValueChange={setPlaceholder}
          showLabel
          showValue
          className="w-full"
        />
      </Showcase.PreviewPanel>
    </div>
  );
}
