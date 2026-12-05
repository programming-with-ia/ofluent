"use client";

import { Button } from "@ofluent/ui/button";
import {
  Check,
  ChevronRight,
  Contrast,
  Layers,
  Monitor,
  Moon,
  Palette,
  Sun,
} from "@ofluent/ui/icons";
import { Input } from "@ofluent/ui/input";
import { fluentColors } from "@ofluent/ui/lib/theme";
import { Switch } from "@ofluent/ui/switch";
import { useTheme } from "next-themes";
import { type ReactNode, useEffect, useState } from "react";
import { useAccent } from "@/components/theme-provider";

const sections = [
  { id: "overview", label: "Overview", icon: Layers },
  { id: "appearance", label: "Appearance", icon: Contrast },
  { id: "colors", label: "Accent colors", icon: Palette },
  { id: "controls", label: "Controls", icon: ChevronRight },
];

function Panel({
  title,
  description,
  children,
  id,
}: {
  title: string;
  description: string;
  children: ReactNode;
  id: string;
}) {
  return (
    <section id={id} className="scroll-mt-8 space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="rounded-lg border bg-card p-5 sm:p-6">{children}</div>
    </section>
  );
}

export function ThemeGallery() {
  const { theme, setTheme } = useTheme();
  const { accent, setAccent } = useAccent();
  const [mounted, setMounted] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [name, setName] = useState("My Fluent app");
  const [saved, setSaved] = useState(false);
  useEffect(() => setMounted(true), []);
  const selectedColor = fluentColors.find((color) => color.value === accent);

  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only z-50 rounded bg-primary p-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <header className="flex h-14 items-center gap-3 border-b px-5 sm:px-7">
        <div
          aria-hidden="true"
          className="grid size-7 grid-cols-2 gap-0.5 rounded-sm bg-primary p-1.5 text-primary-foreground"
        >
          <span className="bg-current" />
          <span className="bg-current opacity-80" />
          <span className="bg-current opacity-80" />
          <span className="bg-current opacity-60" />
        </div>
        <span className="text-sm font-semibold">OFluent</span>
        <span className="ml-2 border-l pl-4 text-xs text-muted-foreground">
          Component gallery
        </span>
        <span className="ml-auto rounded border px-2 py-0.5 text-xs text-muted-foreground">
          Foundation / 0.1
        </span>
      </header>
      <div className="mx-auto grid max-w-[1440px] md:grid-cols-[228px_1fr]">
        <aside className="border-b p-4 md:sticky md:top-0 md:h-[calc(100dvh-3.5rem)] md:border-b-0">
          <p className="hidden px-3 pb-3 pt-4 text-xs font-semibold text-muted-foreground md:block">
            GET STARTED
          </p>
          <nav
            aria-label="Gallery sections"
            className="flex flex-wrap gap-1 md:flex-col"
          >
            {sections.map(({ id, label, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </a>
            ))}
          </nav>
          <p className="absolute bottom-7 hidden px-3 text-xs leading-5 text-muted-foreground md:block">
            Fluent design.
            <br />
            Built for the web.
          </p>
        </aside>
        <main
          id="main"
          className="min-w-0 space-y-10 border-x bg-card/40 px-5 py-8 sm:px-10 lg:px-14 lg:py-12"
        >
          <section id="overview" className="scroll-mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              A fresh foundation
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Feels familiar.
              <br />
              <span className="text-primary">Made yours.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Fluent-inspired components for React. Familiar surfaces,
              thoughtful details, and a color system that adapts to your app.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
              {[
                "Base UI primitives",
                "Tailwind CSS",
                "Light & dark themes",
              ].map((label) => (
                <span
                  key={label}
                  className="rounded-full border bg-card px-3 py-1"
                >
                  {label}
                </span>
              ))}
            </div>
          </section>

          <Panel
            id="appearance"
            title="Appearance"
            description="Choose a look, or let your system decide."
          >
            <fieldset
              className="grid gap-3 sm:grid-cols-3"
              aria-label="Color theme"
            >
              {(
                [
                  { value: "light", label: "Light", icon: Sun },
                  { value: "dark", label: "Dark", icon: Moon },
                  { value: "system", label: "System", icon: Monitor },
                ] as const
              ).map(({ value, label, icon: Icon }) => (
                <Button
                  key={value}
                  aria-pressed={mounted && theme === value}
                  onClick={() => setTheme(value)}
                  className="h-auto flex-col gap-3 border-border bg-background p-4 aria-pressed:border-primary aria-pressed:ring-1 aria-pressed:ring-primary"
                >
                  <div
                    aria-hidden="true"
                    className={`flex h-20 w-full gap-2 overflow-hidden rounded border p-2 ${value === "dark" ? "border-white/10 bg-[#202020]" : value === "light" ? "border-black/10 bg-[#f3f3f3]" : "border-border bg-linear-to-r from-[#f3f3f3] from-50% to-[#202020] to-50%"}`}
                  >
                    <div className="w-1/4 rounded-sm bg-primary/30" />
                    <div className="flex-1 rounded-sm border border-black/10 bg-white/40 p-2">
                      <div className="mb-2 h-1 w-2/3 rounded bg-primary/60" />
                      <div className="h-1 w-1/2 rounded bg-primary/20" />
                    </div>
                  </div>
                  <span className="flex w-full items-center gap-2">
                    <Icon aria-hidden="true" className="size-4" />
                    {label}
                    <span className="ml-auto size-4">
                      {mounted && theme === value && (
                        <Check aria-hidden="true" />
                      )}
                    </span>
                  </span>
                </Button>
              ))}
            </fieldset>
          </Panel>

          <Panel
            id="colors"
            title="Accent colors"
            description="Choose from the Windows accent palette."
          >
            <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
              <span
                className="size-3 rounded-full border"
                style={{ backgroundColor: accent }}
              />
              <span className="font-medium">{selectedColor?.name}</span>
              <code className="ml-auto text-xs text-muted-foreground">
                {accent.toUpperCase()}
              </code>
            </div>
            <fieldset
              aria-label="Accent color"
              className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-12"
            >
              {fluentColors.map((color) => (
                <Button
                  key={color.name}
                  aria-label={`${color.name} (${color.value})`}
                  title={`${color.name} · ${color.value}`}
                  aria-pressed={accent === color.value}
                  onClick={() => setAccent(color.value)}
                  className="h-9 w-full rounded-md border-black/10 p-0 outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-foreground"
                  style={{ backgroundColor: color.value }}
                >
                  {accent === color.value && (
                    <span className="flex size-5 items-center justify-center rounded-full bg-black/65 text-white">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                  )}
                </Button>
              ))}
            </fieldset>
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Your accent adapts for dark mode. Appearance and color preferences
              are saved on this device.
            </p>
          </Panel>

          <Panel
            id="controls"
            title="A few familiar controls"
            description="A small preview of the component foundation."
          >
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setSaved(true);
              }}
              className="space-y-6"
            >
              <div className="max-w-sm space-y-2">
                <label htmlFor="app-name" className="text-sm font-medium">
                  App name
                </label>
                <Input
                  id="app-name"
                  name="appName"
                  value={name}
                  onValueChange={(value) => {
                    setName(value);
                    setSaved(false);
                  }}
                  placeholder="Give your app a name"
                  required
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <label
                    htmlFor="notifications"
                    className="text-sm font-medium"
                  >
                    Notifications
                  </label>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Keep me up to date with activity.
                  </p>
                </div>
                <Switch
                  id="notifications"
                  name="notifications"
                  checked={notifications}
                  onCheckedChange={(checked) => {
                    setNotifications(checked);
                    setSaved(false);
                  }}
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 border-t pt-5">
                <Button type="submit" variant="primary">
                  Save preview
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setName("My Fluent app");
                    setNotifications(true);
                    setSaved(false);
                  }}
                >
                  Reset
                </Button>
                <Button type="button" disabled>
                  Disabled
                </Button>
                <output
                  aria-live="polite"
                  className="text-xs text-muted-foreground"
                >
                  {saved
                    ? `Preview saved for ${name}.`
                    : "Changes here are just a preview."}
                </output>
              </div>
            </form>
          </Panel>

          <section
            aria-label="System colors"
            className="grid gap-3 sm:grid-cols-3"
          >
            <div className="rounded-md border bg-success p-4 text-sm text-success-foreground">
              Ready to build
            </div>
            <div className="rounded-md border bg-warning p-4 text-sm text-warning-foreground">
              Work in progress
            </div>
            <div className="rounded-md border bg-danger p-4 text-sm text-danger-foreground">
              Something needs attention
            </div>
          </section>
          <footer className="border-t pt-5 text-xs text-muted-foreground">
            OFluent · Inspired by WinUI 3 and the WinUI 3 Gallery.
          </footer>
        </main>
      </div>
    </div>
  );
}
