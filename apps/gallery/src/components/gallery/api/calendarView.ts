import type * as CalendarViewUI from "@ofluent/ui/calendar-view";
import type { ComponentProps } from "react";
import { type ApiReference, defineApiComponent } from "./types";

export const calendarViewApi = {
  components: [
    defineApiComponent<ComponentProps<typeof CalendarViewUI.CalendarView>>({
      componentName: "CalendarView",
      props: [
        {
          name: "selectedDates",
          type: "readonly string[]",
          description:
            "Controlled selection using Gregorian ISO dates in YYYY-MM-DD format, regardless of the display calendar.",
        },
        {
          name: "defaultSelectedDates",
          type: "readonly string[]",
          description: "Initial selected Gregorian ISO dates.",
          defaultValue: "[]",
        },
        {
          name: "onSelectedDatesChange",
          type: "(dates: string[]) => void",
          description: "Runs when selection changes or is cleared.",
        },
        {
          name: "selectionMode",
          type: '"none" | "single" | "multiple"',
          description: "Controls whether dates can be selected and how many.",
          defaultValue: '"single"',
        },
        {
          name: "displayDate",
          type: "string",
          description:
            "Controlled Gregorian ISO date anchoring the visible page.",
        },
        {
          name: "defaultDisplayDate",
          type: "string",
          description: "Initial visible date, clamped to the date limits.",
          defaultValue: "first selected date or today",
        },
        {
          name: "onDisplayDateChange",
          type: "(date: string) => void",
          description: "Runs when navigation changes the visible date.",
        },
        {
          name: "displayMode",
          type: '"month" | "year" | "decade"',
          description: "Controls the navigation view.",
        },
        {
          name: "defaultDisplayMode",
          type: '"month" | "year" | "decade"',
          description: "Initial navigation view.",
          defaultValue: '"month"',
        },
        {
          name: "onDisplayModeChange",
          type: "(mode: CalendarViewDisplayMode) => void",
          description: "Runs when navigation switches views.",
        },
        {
          name: "minDate",
          type: "string",
          description: "Inclusive minimum Gregorian ISO date.",
          defaultValue: "today minus 100 years",
        },
        {
          name: "maxDate",
          type: "string",
          description: "Inclusive maximum Gregorian ISO date.",
          defaultValue: "today plus 100 years",
        },
        {
          name: "isDateUnavailable",
          type: "(date: string) => boolean",
          description: "Returns true for dates that cannot be selected.",
        },
        {
          name: "locale",
          type: "string",
          description:
            "Locale for labels, date formatting, and the default week start.",
          defaultValue: '"en-US"',
        },
        {
          name: "calendarIdentifier",
          type: "CalendarViewCalendarIdentifier",
          description:
            "Display calendar. Supported identifiers are gregory, buddhist, japanese, roc, persian, indian, hebrew, islamic-civil, islamic-tbla, islamic-umalqura, coptic, ethiopic, and ethioaa. Values remain Gregorian ISO dates.",
          defaultValue: '"gregory"',
        },
        {
          name: "firstDayOfWeek",
          type: '"sun" | "mon" | "tue" | "wed" | "thu" | "fri" | "sat"',
          description: "Overrides the first column of the week.",
          defaultValue: "locale-dependent",
        },
        {
          name: "isGroupLabelVisible",
          type: "boolean",
          description: "Shows group labels in the calendar navigation views.",
          defaultValue: "true",
        },
        {
          name: "isOutOfScopeEnabled",
          type: "boolean",
          description:
            "Dims dates outside the current month or year. Disabling this does not hide or disable them.",
          defaultValue: "true",
        },
        {
          name: "isTodayHighlighted",
          type: "boolean",
          description: "Highlights the current date.",
          defaultValue: "true",
        },
        {
          name: "isResetEnabled",
          type: "boolean",
          description: "Shows the action that clears selected dates.",
          defaultValue: "false",
        },
        {
          name: "resetLabel",
          type: "string",
          description: "Accessible name for the reset action.",
          defaultValue: '"Clear selected dates"',
        },
        {
          name: "disabled",
          type: "boolean",
          description: "Prevents interaction with the control.",
          defaultValue: "false",
        },
        {
          name: "todayDate",
          type: "string",
          description:
            "Overrides today with a Gregorian ISO date for deterministic rendering.",
          defaultValue: "local current date",
        },
        {
          name: "previousLabel",
          type: "string",
          description: "Accessible name for backward navigation.",
          defaultValue: '"Previous"',
        },
        {
          name: "nextLabel",
          type: "string",
          description: "Accessible name for forward navigation.",
          defaultValue: '"Next"',
        },
        {
          name: "getDisplayModeLabel",
          type: "(mode: CalendarViewDisplayMode) => string",
          description:
            "Accessible label for the button that changes the navigation view.",
          defaultValue: "Choose month or Choose year",
        },
      ],
    }),
  ],
} satisfies ApiReference;
