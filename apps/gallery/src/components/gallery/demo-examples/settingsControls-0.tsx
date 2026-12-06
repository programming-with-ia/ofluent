"use client";

import { Button } from "@ofluent/ui/button";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";
import { Select } from "@ofluent/ui/select";
import { SettingsCard, SettingsGroup } from "@ofluent/ui/settings";
import { Switch } from "@ofluent/ui/switch";
import { useState } from "react";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  const [saved, setSaved] = useState(false);
  return (
    <Showcase.PreviewMain>
      <SettingsGroup header="Preferences" className="w-full">
        <SettingsCard
          header="Notifications"
          description="Receive updates about your account."
          icon={<SegoeIcon icon="Ringer" />}
        >
          <Switch aria-label="Notifications" defaultChecked />
        </SettingsCard>
        <SettingsCard
          header="Language"
          description="Choose the language used in the app."
        >
          <Select
            aria-label="Language"
            defaultValue="en"
            options={[
              { value: "en", label: "English" },
              { value: "de", label: "Deutsch" },
            ]}
          />
        </SettingsCard>
        <SettingsCard
          header="Backup"
          description="Save a copy of your preferences."
        >
          <Button variant="secondary" onClick={() => setSaved(true)}>
            Back up now
          </Button>
        </SettingsCard>
        <SettingsCard
          header="Restore defaults"
          description="Reset your preferences."
          onClick={() => setSaved(false)}
        />
        <SettingsCard
          header="About OFluent"
          description="Learn about this component library."
          href="/demo/introduction"
        />
        <SettingsCard
          header="Managed by your organization"
          description="This setting is unavailable."
          disabled
        >
          <Switch aria-label="Managed setting" defaultChecked />
        </SettingsCard>
        <output className="block text-xs">
          {saved ? "Preferences backed up." : "No backup created."}
        </output>
      </SettingsGroup>
    </Showcase.PreviewMain>
  );
}
