"use client";

import { Button } from "@ofluent/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@ofluent/ui/dropdown-menu";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { SettingsExpander, SettingsPanelRow } from "@ofluent/ui/settings";
import { useState } from "react";
import { Showcase } from "../demo-helpers";

const apps = [
  { name: "Game Bar", icon: "Game", color: "text-lime-300" },
  { name: "Nearby sharing", icon: "Share", color: "text-white" },
  { name: "Snipping Tool", icon: "Cut", color: "text-white" },
] as const;

export default function Demo() {
  const [status, setStatus] = useState("");
  return (
    <Showcase.PreviewMain>
      <SettingsExpander
        header="Apps"
        description="Manage app options."
        icon={<SegoeIcon icon="AllApps" />}
        defaultOpen
      >
        {apps.map((app) => (
          <SettingsPanelRow
            key={app.name}
            header={app.name}
            icon={
              <span className="flex size-6 shrink-0 items-center justify-center rounded-sm bg-sky-600">
                <SegoeIcon icon={app.icon} className={app.color} size={18} />
              </span>
            }
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={`Options for ${app.name}`}
                render={<Button variant="ghost" size="icon" className="h-10 -m-2.5" />}
              >
                <SegoeIcon icon="More" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() =>
                    setStatus(`${app.name} advanced options selected.`)
                  }
                >
                  Advanced options
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setStatus(`${app.name} permissions selected.`)}
                >
                  App permissions
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SettingsPanelRow>
        ))}
      </SettingsExpander>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {status}
      </p>
    </Showcase.PreviewMain>
  );
}
