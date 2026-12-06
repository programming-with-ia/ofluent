"use client";
import { List, ListItem, useList } from "@ofluent/ui/collection";
import { ScrollArea } from "@ofluent/ui/scroll-area";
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
      <ScrollArea
        id="listview"
        viewportProps={list.forContainer}
        viewportClassName="scroll-py-1 scroll-pt-11"
        className="h-96 w-full max-w-md min-w-0 rounded-md border"
      >
        <List
          As="table"
          // data-alternating-row
          className="fluent-table table w-full min-w-sm table-auto select-none"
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
      </ScrollArea>
    </Showcase.PreviewMain>
  );
}
