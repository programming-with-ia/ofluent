"use client";
import { List, ListItem, useList } from "@ofluent/ui/collection";
import { useEffect } from "react";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";
import { people } from "../people";

const config = [
  {
    type: "select",
    key: "selectionMode",
    label: "SelectionMode",
    options: [
      {
        label: "Auto",
        value: "auto",
        desc: "Defaults to single selection. Hold 'Shift' to select a range, or 'Control' (or 'Meta') to toggle items.",
      },
      {
        label: "Multiple",
        value: "multi",
        desc: "Click to add or remove items. No need to hold 'Shift' or 'Control'.",
      },
      {
        label: "Single",
        value: "single",
        desc: "Always selects a single item. Ignores 'Shift', 'Control', and other modifier keys.",
      },
    ],
  },
  {
    type: "toggle",
    value: false,
    key: "smoothScrolling",
    label: "SmoothScroll",
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);

  const list = useList({
    maxLength: people.length,
    selectionMode: options.selectionMode,
    smoothScrolling: options.smoothScrolling,
  });

  useEffect(() => {
    const logValues = () => {
      console.log(list.getSelectedValues());
    };
    list.onSelectionChange.connect(logValues);
    return () => {
      list.onSelectionChange.disconnect(logValues);
    };
  }, [list]);

  return (
    <>
      <Showcase.PreviewMain>
        <div
          id="listview"
          {...list.forContainer}
          className="no-scrollbar max-h-96 max-w-md min-w-sm scroll-py-1 overflow-auto rounded-md border p-1"
        >
          <List>
            {people.map((person, idx) => (
              <ListItem
                key={person.first_name + person.last_name}
                reg={list.regItem(idx, idx)}
              >
                {`${person.first_name} ${person.last_name}`}
              </ListItem>
            ))}
          </List>
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
