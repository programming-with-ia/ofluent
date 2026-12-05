import { clsxLite } from "@ofluent/ui/lib/utils";
import { DocsHeader } from "./component-page";

const elevations = [
  "elevation-1",
  "elevation-2",
  "elevation-4",
  "elevation-8",
  "elevation-16",
  "elevation-28",
  "elevation-32",
  "elevation-64",
  "elevation-128",
];

export function Elevation() {
  return (
    <article className="gallery-view pt-0">
      <DocsHeader title="Elevation" />
      <p className="mt-1 mb-7 text-sm text-muted-foreground">
        Nine shadow levels. Switch the gallery theme to compare light and dark.
      </p>
      <div className="grid grid-cols-1 gap-16 rounded-lg bg-background px-10 py-16 sm:grid-cols-2 xl:grid-cols-3">
        {elevations.map((elevation) => (
          <div
            key={elevation}
            className={clsxLite(
              "flex h-36 items-center justify-center rounded-lg bg-card",
              elevation,
            )}
          >
            <code className="text-sm">{elevation}</code>
          </div>
        ))}
      </div>
    </article>
  );
}
