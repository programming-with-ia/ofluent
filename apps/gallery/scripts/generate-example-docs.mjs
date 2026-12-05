import fs from "node:fs/promises";
import path from "node:path";
import { codeToHtml } from "shiki";

const directories = [
  "src/components/gallery/reference-examples",
  "src/components/gallery/demo-examples",
];
const source = {};
const highlighted = {};
for (const directory of directories) {
  for (const name of await fs.readdir(directory)) {
    const match = /^(.*)-(\d+)\.tsx$/.exec(name);
    if (!match) continue;
    const [, id, index] = match;
    const code = (await fs.readFile(path.join(directory, name), "utf8"))
      .replaceAll('"../demo-helpers"', '"@/components/gallery/demo-helpers"')
      .replaceAll('"../people"', '"@/components/gallery/people"');
    source[id] ??= [];
    highlighted[id] ??= [];
    source[id][Number(index)] = code;
    highlighted[id][Number(index)] = await codeToHtml(code, {
      lang: "tsx",
      themes: { light: "github-light", dark: "github-dark" },
      defaultColor: false,
      transformers: [
        {
          pre(node) {
            node.properties.class = "reference-code no-scrollbar";
            delete node.properties.style;
          },
          code(node) {
            node.properties["data-line-numbers"] = "";
          },
          line(node) {
            node.properties["data-line"] = "";
          },
        },
      ],
    });
  }
}
await fs.writeFile(
  "src/components/gallery/reference-source.json",
  `${JSON.stringify(source, null, 2)}\n`,
);
await fs.writeFile(
  "src/components/gallery/reference-highlighted.json",
  `${JSON.stringify(highlighted, null, 2)}\n`,
);
console.log(
  `Generated source and highlighting for ${Object.values(source).flat().length} gallery examples.`,
);
