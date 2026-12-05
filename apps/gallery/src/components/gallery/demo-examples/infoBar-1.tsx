"use client";
import { Button } from "@ofluent/ui/button";
import { InfoBar } from "@ofluent/ui/info-bar";
import { useState } from "react";

import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "open", label: "Is Open", value: true },
  {
    type: "select",
    key: "length",
    label: "Message Length",
    defaultValue: "long",
    options: [
      { value: "short", label: "Short" },
      { value: "long", label: "Long" },
    ],
  },
  {
    type: "select",
    key: "action",
    label: "Action Button",
    options: [
      { value: "none", label: "None" },
      { value: "button", label: "Button" },
      { value: "hyperlink", label: "Hyperlink" },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, setOptions, rendered } = useAutoSidebarFields(config);
  const [acknowledged, setAcknowledged] = useState(false);
  return (
    <div className="flex w-full max-md:flex-col">
      <Showcase.PreviewMain className="flex min-h-[150px] items-center">
        <div className="w-full space-y-3">
          <InfoBar
            title="Title"
            open={options.open}
            onOpenChange={(open) =>
              setOptions((previous) => ({ ...previous, open }))
            }
            message={
              options.length === "short"
                ? "A short essential app message."
                : "A long essential app message for your users to be informed of, acknowledge, or take action on. You can review the details and choose an action whenever you are ready. This message wraps to fit the available space."
            }
            action={
              options.action === "button" ? (
                <Button variant={"secondary"} onClick={() => setAcknowledged(true)}>Action</Button>
              ) : options.action === "hyperlink" ? (
                <Button
                  variant="hyperlink"
                  nativeButton={false}
                  role="link"
                  className="-ml-3" // match to the button x padding
                  render={
                    <a
                      href="https://learn.microsoft.com/windows/apps/design/controls/infobar"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Informational link
                    </a>
                  }
                />
              ) : undefined
            }
          />
          {acknowledged && (
            <output className="block text-sm">Action acknowledged.</output>
          )}
        </div>
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </div>
  );
}
