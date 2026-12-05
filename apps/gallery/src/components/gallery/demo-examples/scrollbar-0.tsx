"use client";

import { Button } from "@ofluent/ui/button";
import { ScrollArea } from "@ofluent/ui/scroll-area";
import { type CSSProperties, useState } from "react";
import { people } from "@/components/gallery/people";

export default function Demo() {
  const [longContent, setLongContent] = useState(false);
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="flex w-full flex-wrap gap-6">
        <section className="space-y-2">
          <h3 className="text-sm font-medium">Vertical</h3>
          <ScrollArea
            className="h-64 w-72 max-w-full rounded border"
            viewportProps={{ role: "region", "aria-label": "People" }}
          >
            <div className="space-y-3 p-4 pr-6">
              {people.map((person) => (
                <p
                  key={person.first_name + person.last_name}
                  className="border-b py-2 text-sm"
                >
                  {person.first_name} {person.last_name}
                </p>
              ))}
            </div>
          </ScrollArea>
        </section>
        <section className="space-y-2">
          <h3 className="text-sm font-medium">Horizontal</h3>
          <ScrollArea
            className="h-32 w-72 max-w-full rounded border"
            viewportProps={{ role: "region", "aria-label": "Horizontal cards" }}
          >
            <div className="flex w-max gap-3 p-4 pb-6">
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                (item) => (
                  <div
                    key={item}
                    className="flex h-20 w-32 items-center justify-center rounded bg-accent text-sm"
                  >
                    Card {item}
                  </div>
                ),
              )}
            </div>
          </ScrollArea>
        </section>
        <section className="space-y-2">
          <h3 className="text-sm font-medium">
            Both directions · custom style
          </h3>
          <ScrollArea
            className="h-64 w-72 max-w-full rounded border"
            style={
              {
                "--scrollbar-thumb": "var(--primary)",
                "--scrollbar-thumb-hover": "var(--primary)",
                "--scrollbar-track": "var(--accent)",
              } as CSSProperties
            }
            viewportProps={{ role: "region", "aria-label": "Project grid" }}
          >
            <div className="grid w-[640px] grid-cols-4 gap-3 p-4 pb-6 pr-6">
              {Array.from({ length: 48 }, (_, index) => index + 1).map(
                (item) => (
                  <div
                    key={item}
                    className="flex h-16 items-center justify-center rounded border text-sm"
                  >
                    Project {item}
                  </div>
                ),
              )}
            </div>
          </ScrollArea>
        </section>
        <section className="space-y-2">
          <h3 className="text-sm font-medium">Right to left</h3>
          <ScrollArea
            dir="rtl"
            className="h-32 w-72 max-w-full rounded border"
            viewportProps={{ role: "region", "aria-label": "RTL cards" }}
          >
            <div className="flex w-max gap-3 p-4 pb-6">
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                (item) => (
                  <div
                    key={item}
                    className="flex h-20 w-32 items-center justify-center rounded bg-accent text-sm"
                  >
                    Card {item}
                  </div>
                ),
              )}
            </div>
          </ScrollArea>
        </section>
        <section className="space-y-2">
          <h3 className="text-sm font-medium">Changing content</h3>
          <ScrollArea
            className="h-32 w-72 max-w-full rounded border"
            viewportProps={{ role: "region", "aria-label": "Changing content" }}
          >
            <div className="space-y-3 p-4 pr-6">
              {Array.from(
                { length: longContent ? 20 : 1 },
                (_, index) => index + 1,
              ).map((item) => (
                <p key={item} className="text-sm">
                  Item {item}
                </p>
              ))}
            </div>
          </ScrollArea>
          <Button onClick={() => setLongContent(!longContent)}>
            {longContent ? "Remove content" : "Add content"}
          </Button>
        </section>
      </div>
    </div>
  );
}
