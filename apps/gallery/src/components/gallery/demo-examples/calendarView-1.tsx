"use client";

import { Button } from "@ofluent/ui/button";
import {
  CalendarView,
  type CalendarViewDisplayMode,
} from "@ofluent/ui/calendar-view";
import { useState } from "react";
import { Showcase } from "../demo-helpers";

export default function Demo() {
  const [dates, setDates] = useState<string[]>(["2024-02-29"]);
  const [displayDate, setDisplayDate] = useState("2024-02-15");
  const [displayMode, setDisplayMode] =
    useState<CalendarViewDisplayMode>("month");
  return (
    <Showcase.PreviewMain className="items-start gap-6">
      <CalendarView
        aria-label="Booking calendar"
        displayDate={displayDate}
        onDisplayDateChange={setDisplayDate}
        displayMode={displayMode}
        onDisplayModeChange={setDisplayMode}
        todayDate="2024-02-15"
        minDate="2024-02-10"
        maxDate="2024-03-20"
        selectionMode="multiple"
        selectedDates={dates}
        onSelectedDatesChange={setDates}
        isDateUnavailable={(date) =>
          date === "2024-02-20" || date === "2024-02-21"
        }
      />
      <div className="flex max-w-72 flex-col items-start gap-3 text-sm">
        <p>
          Choose dates between February 10 and March 20, 2024. February 20 and
          21 are unavailable.
        </p>
        <output>
          Selected dates: {dates.length ? dates.join(", ") : "None"}
        </output>
        <Button variant="secondary" onClick={() => setDates([])}>
          Clear selection
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            setDisplayDate("2024-02-29");
            setDisplayMode("month");
          }}
        >
          Show leap day
        </Button>
      </div>
    </Showcase.PreviewMain>
  );
}
