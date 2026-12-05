"use client";

import { ComboBox } from "@ofluent/ui/combobox";
import { useState } from "react";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  const [selectedColor, setSelectedColor] = useState("red");
  const items = [
    { value: "blue", label: "Blue" },
    { value: "green", label: "Green" },
    { value: "red", label: "Red" },
    { value: "yellow", label: "Yellow" },
  ];
  return (
    <Showcase.PreviewMain className="flex flex-col gap-2 w-fit flex-none">
      Colors
      <ComboBox
        aria-label="Colors"
        options={items}
        className="w-fit min-w-40"
        value={selectedColor}
        onValueChange={(c) => {
          if (c !== null) setSelectedColor(c);
        }}
      />
      <span
        className="flex h-8 w-24 self-center"
        style={{ background: selectedColor }}
      />
    </Showcase.PreviewMain>
  );
}
