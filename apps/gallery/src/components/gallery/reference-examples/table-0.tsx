"use client";
import { List, ListItem, useList } from "@ofluent/ui/collection";
import { useEffect, useMemo } from "react";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  const list = useList({ maxLength: 25 });

  const users = useMemo(
    () =>
      Array.from({ length: 25 }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
      })),
    [],
  );

  useEffect(() => {
    list.onSelectionChange.connect((_selection) => {
      console.log(list.getSelectedValues());
    });
  }, [list.getSelectedValues, list.onSelectionChange.connect]);

  return (
    <Showcase.PreviewMain>
      <div
        id="listview"
        {...list.forContainer}
        className="no-scrollbar max-h-96 max-w-md min-w-sm scroll-py-1 scroll-pt-11 overflow-auto rounded-md border"
      >
        <List
          As="table"
          // data-alternating-row
          className="fluent-table table min-w-full table-auto select-none"
        >
          <thead className="z-10">
            <tr
              //+ border-b is not work && divide-x issue on scroll
              className="ring-border bg-background sticky top-0 z-10 ring"
            >
              <th className="px-4 py-1.5 text-left font-normal">ID</th>
              <th className="px-4 py-1.5 text-left font-normal">Name</th>
              <th className="px-4 py-1.5 text-left font-normal">Email</th>
            </tr>
          </thead>
          <tbody className="px-2">
            {users.map((user, idx) => (
              <ListItem
                As="tr"
                reg={list.regItem(idx, `id:${user.id}`)}
                key={user.id}
              >
                <td className="px-4 py-2.5">{user.id}</td>
                <td className="px-4 py-2.5">{user.name}</td>
                <td className="px-4 py-2.5">{user.email}</td>
              </ListItem>
            ))}
          </tbody>
        </List>
      </div>
    </Showcase.PreviewMain>
  );
}
