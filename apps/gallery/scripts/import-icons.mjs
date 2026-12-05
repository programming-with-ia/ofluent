import fs from "node:fs";
import { readFontCodepoints, readIconMap } from "./audit-icons.mjs";

const source = process.argv[2];
if (!source) throw new Error("Pass the path to WinUI Gallery IconsData.json");
const upstream = JSON.parse(fs.readFileSync(source, "utf8"));
const mapPath = "packages/ui/src/lib/segoe-icons.ts";
const icons = readIconMap(mapPath);
const font = readFontCodepoints("apps/gallery/public/fonts/Segoe-UI-Icons.ttf");
const supported = upstream.filter((icon) =>
  font.has(Number.parseInt(icon.Code, 16)),
);
for (const [name, code] of Object.entries(icons)) {
  if (!font.has(Number.parseInt(code, 16))) delete icons[name];
}
for (const icon of supported) icons[icon.Name] = icon.Code.toUpperCase();
fs.writeFileSync(
  mapPath,
  `// Icon names and aliases. See THIRD_PARTY_NOTICES.md.\nconst Icons = {\n${Object.entries(
    icons,
  )
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, code]) => `  ${name}: "\\u${code.toLowerCase()}",`)
    .join("\n")}\n} as const;\n\nexport default Icons;\n`,
);
fs.writeFileSync(
  "apps/gallery/src/components/gallery/icon-data.json",
  `${JSON.stringify(
    supported.map((icon) => ({
      name: icon.Name,
      code: icon.Code.toUpperCase(),
      tags: icon.Tags,
    })),
    null,
    2,
  )}\n`,
);
console.log(
  `Imported ${supported.length} icons supported by the bundled font.`,
);
