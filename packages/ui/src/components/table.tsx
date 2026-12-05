"use client";
import { useState } from "react";
import { ArrowDown, ArrowUp } from "../icons";

export function Table<T extends Record<string, string>>({
  items,
  columns,
  caption,
  getKey,
}: {
  items: T[];
  columns: { key: keyof T; label: string }[];
  caption: string;
  getKey: (item: T) => string;
}) {
  const [sort, setSort] = useState<{ key: keyof T; ascending: boolean } | null>(
    null,
  );
  const sorted = sort
    ? [...items].sort(
        (a, b) =>
          a[sort.key].localeCompare(b[sort.key]) * (sort.ascending ? 1 : -1),
      )
    : items;
  return (
    <div className="max-h-80 overflow-auto rounded border">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="sticky top-0 bg-card">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                aria-sort={
                  sort?.key === column.key
                    ? sort.ascending
                      ? "ascending"
                      : "descending"
                    : "none"
                }
                className="border-b font-medium"
              >
                <button
                  type="button"
                  className="flex w-full items-center gap-2 px-4 py-3 text-left hover:bg-accent"
                  onClick={() =>
                    setSort({
                      key: column.key,
                      ascending:
                        sort?.key === column.key ? !sort.ascending : true,
                    })
                  }
                >
                  {column.label}
                  {sort?.key === column.key &&
                    (sort.ascending ? (
                      <ArrowUp size={12} />
                    ) : (
                      <ArrowDown size={12} />
                    ))}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((item) => (
            <tr
              key={getKey(item)}
              className="border-b last:border-b-0 even:bg-foreground/3 hover:bg-foreground/5"
            >
              {columns.map((column) => (
                <td key={String(column.key)} className="px-4 py-2.5">
                  {item[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
