"use client";
import { List, ListItem, useList } from "@ofluent/ui/collection";
import { people } from "../people";

export default function Demo() {
  const list = useList({
    maxLength: people.length,
    selectionMode: "auto",
    smoothScrolling: false,
  });

  return (
    <div
      id="listview"
      {...list.forContainer}
      className="no-scrollbar max-h-96 max-w-md min-w-sm scroll-py-1 overflow-auto rounded-md border p-1"
    >
      <List>
        {people.map((person, idx) => (
          <ListItem
            key={person.first_name + person.last_name}
            className="max-h-[auto] gap-4 py-1"
            reg={list.regItem(idx, idx)}
          >
            <span className="bg-foreground/50 inline-flex size-8 rounded-full" />
            <div className="flex flex-col">
              <span className="font-medium">
                {`${person.first_name} ${person.last_name}`}
              </span>
              <span className="-mt-0.5">{person.company}</span>
            </div>
          </ListItem>
        ))}
      </List>
    </div>
  );
}
