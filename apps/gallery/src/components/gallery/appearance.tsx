"use client";
import { Monitor } from "@ofluent/ui/icons";
import { Select } from "@ofluent/ui/select";
import { SettingsCard, SettingsGroup } from "@ofluent/ui/settings";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Appearance() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <SettingsGroup header="Personalization">
      <SettingsCard
        header="App theme"
        description="Select a light or dark appearance, or follow your system."
        icon={<Monitor />}
      >
        <Select
          aria-label="App theme"
          value={mounted ? (theme ?? null) : null}
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
            { value: "system", label: "Use system setting" },
          ]}
          onValueChange={(value) => {
            if (value) setTheme(value);
          }}
        />
      </SettingsCard>
    </SettingsGroup>
  );
}
