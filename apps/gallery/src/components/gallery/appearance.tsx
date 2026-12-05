"use client";
import { Button } from "@ofluent/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@ofluent/ui/card";
import { Check, Monitor, Moon, Sun } from "@ofluent/ui/icons";
import { fluentColors } from "@ofluent/ui/lib/theme";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useAccent } from "@/components/theme-provider";

export function Appearance() {
  const { theme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>App theme</CardTitle>
          <CardDescription>
            Select a light or dark appearance, or follow your system.
          </CardDescription>
        </CardHeader>
        <div className="flex flex-wrap gap-2">
          {[
            { value: "light", label: "Light", icon: Sun },
            { value: "dark", label: "Dark", icon: Moon },
            { value: "system", label: "Use system setting", icon: Monitor },
          ].map((item) => (
            <Button
              key={item.value}
              aria-pressed={mounted && theme === item.value}
              variant={mounted && theme === item.value ? "primary" : "default"}
              onClick={() => setTheme(item.value)}
            >
              <item.icon />
              {item.label}
            </Button>
          ))}
        </div>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Accent color</CardTitle>
          <CardDescription>
            Choose a Windows accent color. Your choice applies throughout the
            gallery.
          </CardDescription>
        </CardHeader>
        <Button
          className="mb-4"
          aria-pressed={accent === "reference"}
          onClick={() => setAccent("reference")}
        >
          Default accent
        </Button>
        <div className="flex max-w-2xl flex-wrap gap-2">
          {fluentColors.map((color) => (
            <button
              key={color.name}
              type="button"
              title={color.name}
              aria-label={`${color.name} ${color.value}`}
              aria-pressed={accent === color.value}
              onClick={() => setAccent(color.value)}
              className="flex size-9 items-center justify-center rounded border border-black/10 outline-none ring-offset-2 ring-offset-card focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-ring"
              style={{ backgroundColor: color.value }}
            >
              {accent === color.value && (
                <Check size={18} className="text-white drop-shadow-md" />
              )}
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Selected:{" "}
          {accent === "reference"
            ? "Default accent"
            : fluentColors.find((color) => color.value === accent)?.name}
          {accent !== "reference" && <> · {accent}</>}
        </p>
      </Card>
    </div>
  );
}
