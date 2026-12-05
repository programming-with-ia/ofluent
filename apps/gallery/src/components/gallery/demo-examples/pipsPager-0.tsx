"use client";
import { FlipView, FlipViewItem } from "@ofluent/ui/flip-view";
import { PipsPager } from "@ofluent/ui/pips-pager";
import { useState } from "react";
import { Showcase } from "../demo-helpers";

const pictures = Array.from(
  { length: 8 },
  (_, index) => `LandscapeImage${index + 1}.jpg`,
);

export default function Demo() {
  const [selected, setSelected] = useState(0);
  return (
    <Showcase.PreviewMain className="flex flex-col items-center">
      <FlipView
        aria-label="Landscape gallery"
        className="w-100"
        selectedIndex={selected}
        onSelectedIndexChange={setSelected}
      >
        {pictures.map((picture, index) => (
          <FlipViewItem key={picture} label={`Landscape ${index + 1}`}>
            <img
              src={`/SampleMedia/${picture}`}
              alt={`Landscape ${index + 1}`}
              draggable={false}
            />
          </FlipViewItem>
        ))}
      </FlipView>
      <PipsPager
        aria-label="Landscape pages"
        className="mt-3"
        numberOfPages={pictures.length}
        selectedPageIndex={selected}
        onSelectedPageIndexChange={setSelected}
      />
    </Showcase.PreviewMain>
  );
}
