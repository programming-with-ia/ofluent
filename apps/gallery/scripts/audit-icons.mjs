import fs from "node:fs";
import { pathToFileURL } from "node:url";

export function readFontCodepoints(path) {
  const font = fs.readFileSync(path);
  let cmap;
  for (let i = 0; i < font.readUInt16BE(4); i++) {
    const record = 12 + i * 16;
    if (font.toString("ascii", record, record + 4) === "cmap") {
      cmap = font.readUInt32BE(record + 8);
    }
  }
  if (cmap === undefined) throw new Error("Font has no cmap");
  const codes = new Set();
  for (let i = 0; i < font.readUInt16BE(cmap + 2); i++) {
    const record = cmap + 4 + i * 8;
    const platform = font.readUInt16BE(record);
    const encoding = font.readUInt16BE(record + 2);
    if (platform !== 0 && !(platform === 3 && [1, 10].includes(encoding)))
      continue;
    const table = cmap + font.readUInt32BE(record + 4);
    const format = font.readUInt16BE(table);
    if (format === 4) {
      const count = font.readUInt16BE(table + 6) / 2;
      const ends = table + 14;
      const starts = ends + count * 2 + 2;
      const deltas = starts + count * 2;
      const offsets = deltas + count * 2;
      for (let segment = 0; segment < count; segment++) {
        const end = font.readUInt16BE(ends + segment * 2);
        const start = font.readUInt16BE(starts + segment * 2);
        const delta = font.readInt16BE(deltas + segment * 2);
        const offsetPos = offsets + segment * 2;
        const offset = font.readUInt16BE(offsetPos);
        for (let code = start; code <= end && code < 0xffff; code++) {
          const raw = offset
            ? font.readUInt16BE(offsetPos + offset + (code - start) * 2)
            : code;
          const glyph = offset && raw === 0 ? 0 : (raw + delta) & 0xffff;
          if (glyph) codes.add(code);
        }
      }
    } else if (format === 12) {
      for (let group = 0; group < font.readUInt32BE(table + 12); group++) {
        const pos = table + 16 + group * 12;
        const start = font.readUInt32BE(pos);
        const end = font.readUInt32BE(pos + 4);
        const glyph = font.readUInt32BE(pos + 8);
        for (let code = start; code <= end; code++)
          if (glyph + code - start) codes.add(code);
      }
    }
  }
  return codes;
}

export function readIconMap(path) {
  return Object.fromEntries(
    [...fs.readFileSync(path, "utf8").matchAll(/(\w+): "\\u([0-9a-f]+)"/g)].map(
      (m) => [m[1], m[2].toUpperCase()],
    ),
  );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href &&
  process.argv[2]
) {
  const local = readIconMap("packages/ui/src/lib/segoe-icons.ts");
  const upstream = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
  const codes = new Set(upstream.map((i) => i.Code.toUpperCase()));
  const font = readFontCodepoints(
    "apps/gallery/public/fonts/Segoe-UI-Icons.ttf",
  );
  console.log(
    JSON.stringify(
      {
        local: Object.keys(local).length,
        upstream: upstream.length,
        conflicts: upstream.filter(
          (i) => local[i.Name] && local[i.Name] !== i.Code.toUpperCase(),
        ),
        localOnly: Object.entries(local).filter(([, c]) => !codes.has(c)),
        unavailable: upstream.filter(
          (i) => !font.has(Number.parseInt(i.Code, 16)),
        ),
        localUnavailable: Object.entries(local).filter(
          ([, c]) => !font.has(Number.parseInt(c, 16)),
        ),
        renames: upstream
          .filter(
            (i) =>
              !local[i.Name] &&
              Object.values(local).includes(i.Code.toUpperCase()),
          )
          .map((i) => [
            i.Name,
            Object.entries(local)
              .filter(([, c]) => c === i.Code.toUpperCase())
              .map(([n]) => n),
          ]),
      },
      null,
      2,
    ),
  );
}
