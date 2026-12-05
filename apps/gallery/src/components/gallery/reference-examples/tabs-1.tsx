"use client";

import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { Segmented, Tabs, TabsContent } from "@ofluent/ui/tabs";

const items = [
  { value: "song", label: "Song", icon: "MusicNote" },
  { value: "album", label: "Album", icon: "MusicAlbum" },
  { value: "artist", label: "Artist", icon: "People" },
] as const;

export default function Example() {
  return (
    <div className="flex flex-wrap gap-8">
      {(["text", "icons", "text and icons"] as const).map((content) => (
        <Tabs key={content} defaultValue="song">
          <Segmented.TabsList aria-label={`Segmented ${content}`}>
            {items.map(({ value, label, icon }) => (
              <Segmented.TabsTrigger
                key={value}
                value={value}
                aria-label={label}
              >
                {content !== "text" && <SegoeIcon icon={icon} />}
                {content !== "icons" && label}
              </Segmented.TabsTrigger>
            ))}
          </Segmented.TabsList>
          {items.map(({ value }) => (
            <TabsContent
              key={value}
              value={value}
              className="min-w-48 rounded-lg bg-foreground/5 px-6 py-10 text-center capitalize"
            >
              {value} Interface
            </TabsContent>
          ))}
        </Tabs>
      ))}
    </div>
  );
}
