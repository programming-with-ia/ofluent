"use client";

import { Checkbox } from "@ofluent/ui/checkbox";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import {
  SettingsExpander,
  SettingsGroup,
  SettingsPanelRow,
} from "@ofluent/ui/settings";
import { Switch } from "@ofluent/ui/switch";
import { useId, useState } from "react";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const notificationsId = useId();
  return (
    <Showcase.PreviewMain>
      <SettingsGroup header="Advanced preferences" className="w-full">
        <SettingsExpander
          header="Sound"
          description="Manage playback and notification sounds."
          icon={<SegoeIcon icon="Volume" />}
          open={open}
          onOpenChange={setOpen}
          headerContent={<Switch aria-label="Enable sound" defaultChecked />}
        >
          <SettingsPanelRow
            header="Notification sounds"
            description="Play a sound when a new notification arrives."
          >
            <Switch aria-label="Notification sounds" defaultChecked />
          </SettingsPanelRow>
          <SettingsPanelRow
            disabled
            header="Startup sound"
            description="Play a sound when the app opens. This longer description wraps without pushing the control outside the card."
          >
            <Switch aria-label="Startup sound" />
          </SettingsPanelRow>
        </SettingsExpander>
        <SettingsExpander
          header="Notifications"
          description="Get notifications from apps and other senders."
          icon={<SegoeIcon icon="Ringer" />}
          defaultOpen
          headerContent={
            <label
              htmlFor={notificationsId}
              className="flex items-center gap-3 text-sm"
            >
              {notificationsEnabled ? "On" : "Off"}
              <Switch
                id={notificationsId}
                aria-label="Enable notifications"
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </label>
          }
        >
          {[
            "Allow notifications to play sounds",
            "Show notifications on the lock screen",
            "Show reminders and incoming VoIP calls on the lock screen",
            "Show notification bell icon",
          ].map((label, index) => (
            <SettingsPanelRow
              key={label}
              header={
                <span className="flex items-center">
                  <Checkbox label={label} defaultChecked={index === 0} />
                </span>
              }
            />
          ))}
        </SettingsExpander>
        <SettingsExpander
          header="Unavailable options"
          description="These options are managed by your organization."
          disabled
        >
          <SettingsPanelRow header="Updates">
            <Switch aria-label="Updates" />
          </SettingsPanelRow>
        </SettingsExpander>
      </SettingsGroup>
      <SettingsGroup header="About" className="mt-6 w-full">
        <SettingsExpander
          header="OFluent"
          description="Fluent React components built with Base UI and Tailwind CSS."
          icon={<SegoeIcon icon="Code" />}
          defaultOpen
        >
          <SettingsPanelRow
            header={
              <span className="flex items-center justify-between gap-4">
                View the source repository
                <SegoeIcon icon="OpenInNewWindow" size={12} />
              </span>
            }
            href="https://github.com/programming-with-ia/ofluent"
          />
          <SettingsPanelRow
            header={
              <span className="flex items-center justify-between gap-4">
                Report a bug or request a component
                <SegoeIcon icon="OpenInNewWindow" size={12} />
              </span>
            }
            href="https://github.com/programming-with-ia/ofluent/issues/new"
          />
        </SettingsExpander>
      </SettingsGroup>
    </Showcase.PreviewMain>
  );
}
