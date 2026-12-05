"use client";

import { CalendarView } from "@ofluent/ui/calendar-view";
import {
  type AutoSidebarFields,
  Showcase,
  useAutoSidebarFields,
} from "../demo-helpers";

const config = [
  { type: "toggle", key: "enabled", label: "IsEnabled", value: true },
  { type: "toggle", key: "reset", label: "IsResetEnabled", value: false },
  {
    type: "toggle",
    key: "groupLabels",
    label: "IsGroupLabelVisible",
    value: true,
  },
  {
    type: "toggle",
    key: "outOfScope",
    label: "IsOutOfScopeEnabled",
    value: true,
  },
  {
    type: "select",
    key: "selection",
    label: "SelectionMode",
    options: [
      { value: "single", label: "Single" },
      { value: "multiple", label: "Multiple" },
      { value: "none", label: "None" },
    ],
  },
  {
    type: "select",
    key: "calendar",
    label: "CalendarIdentifier",
    options: [
      { value: "gregory", label: "Gregorian" },
      { value: "hebrew", label: "Hebrew" },
      { value: "islamic-civil", label: "Hijri (civil)" },
      { value: "islamic-tbla", label: "Hijri (tabular)" },
      { value: "islamic-umalqura", label: "UmAlQura" },
      { value: "japanese", label: "Japanese" },
      { value: "persian", label: "Persian" },
      { value: "roc", label: "Taiwan" },
      { value: "buddhist", label: "Thai (Buddhist)" },
      { value: "indian", label: "Indian" },
      { value: "coptic", label: "Coptic" },
      { value: "ethiopic", label: "Ethiopic" },
      { value: "ethioaa", label: "Ethiopic Amete Alem" },
    ],
  },
  {
    type: "select",
    key: "locale",
    label: "Language",
    options: [
      { value: "en-US", label: "English (United States)" },
      { value: "en-GB", label: "English (United Kingdom)" },
      { value: "de-DE", label: "Deutsch" },
      { value: "fr-FR", label: "Français" },
      { value: "ar-SA", label: "العربية" },
      { value: "he-IL", label: "עברית" },
      { value: "ja-JP", label: "日本語" },
      { value: "th-TH", label: "ไทย" },
    ],
  },
] as const satisfies AutoSidebarFields[];

export default function Demo() {
  const { options, rendered } = useAutoSidebarFields(config);
  return (
    <>
      <Showcase.PreviewMain className="items-start">
        <CalendarView
          aria-label="Example calendar"
          disabled={!options.enabled}
          isResetEnabled={options.reset}
          selectionMode={options.selection}
          calendarIdentifier={options.calendar}
          locale={options.locale}
          isGroupLabelVisible={options.groupLabels}
          isOutOfScopeEnabled={options.outOfScope}
        />
      </Showcase.PreviewMain>
      <Showcase.PreviewPanel className="flex flex-col gap-4 text-sm">
        {rendered}
      </Showcase.PreviewPanel>
    </>
  );
}
