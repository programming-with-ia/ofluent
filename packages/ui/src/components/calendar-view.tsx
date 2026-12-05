"use client";

import { Button } from "@base-ui/react/button";
import {
  type CalendarDate,
  createCalendar,
  type DayOfWeek,
  endOfMonth,
  endOfYear,
  getLocalTimeZone,
  isSameDay,
  isSameMonth,
  isSameYear,
  parseDate,
  startOfMonth,
  startOfWeek,
  startOfYear,
  toCalendar,
  today,
} from "@internationalized/date";
import {
  type ComponentProps,
  type KeyboardEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { clsxLite, cn } from "../lib/utils";
import { SegoeIcon } from "../segoe-icon";

export type CalendarViewDisplayMode = "month" | "year" | "decade";
export type CalendarViewSelectionMode = "none" | "single" | "multiple";
export type CalendarViewCalendarIdentifier =
  | "gregory"
  | "buddhist"
  | "japanese"
  | "roc"
  | "persian"
  | "indian"
  | "hebrew"
  | "islamic-civil"
  | "islamic-tbla"
  | "islamic-umalqura"
  | "coptic"
  | "ethiopic"
  | "ethioaa";
export type CalendarViewProps = Omit<
  ComponentProps<"div">,
  "children" | "defaultValue"
> & {
  /** Gregorian ISO dates (YYYY-MM-DD), regardless of the displayed calendar. */
  selectedDates?: readonly string[];
  defaultSelectedDates?: readonly string[];
  onSelectedDatesChange?: (dates: string[]) => void;
  selectionMode?: CalendarViewSelectionMode;
  displayDate?: string;
  defaultDisplayDate?: string;
  onDisplayDateChange?: (date: string) => void;
  displayMode?: CalendarViewDisplayMode;
  defaultDisplayMode?: CalendarViewDisplayMode;
  onDisplayModeChange?: (mode: CalendarViewDisplayMode) => void;
  minDate?: string;
  maxDate?: string;
  isDateUnavailable?: (date: string) => boolean;
  locale?: string;
  calendarIdentifier?: CalendarViewCalendarIdentifier;
  firstDayOfWeek?: DayOfWeek;
  isGroupLabelVisible?: boolean;
  isOutOfScopeEnabled?: boolean;
  isTodayHighlighted?: boolean;
  isResetEnabled?: boolean;
  resetLabel?: string;
  disabled?: boolean;
  /** Override the local current date, useful for deterministic rendering. */
  todayDate?: string;
  previousLabel?: string;
  nextLabel?: string;
  getDisplayModeLabel?: (mode: CalendarViewDisplayMode) => string;
};

const modeLabel = (mode: CalendarViewDisplayMode) =>
  `Choose ${mode === "year" ? "month" : "year"}`;
const chrome =
  "inline-flex h-8 items-center justify-center rounded-sm hover:bg-foreground/6 active:bg-foreground/4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground disabled:text-foreground/35";

/** Always-visible calendar with month, year, and decade navigation. */
export function CalendarView(props: CalendarViewProps) {
  const [localToday, setLocalToday] = useState<string | null>(null);
  useEffect(() => setLocalToday(today(getLocalTimeZone()).toString()), []);
  const current = props.todayDate ?? localToday;
  // Read the local clock after hydration so prerendering never freezes today's date.
  return current ? (
    <CalendarViewContent {...props} currentDate={current} />
  ) : (
    // biome-ignore lint/a11y/useSemanticElements: A named widget group is not a form fieldset.
    <div
      role="group"
      aria-busy="true"
      aria-label={props["aria-label"] ?? "Calendar"}
      className={cn(
        "h-[355px] w-[314px] rounded-lg border bg-background",
        props.className,
      )}
    />
  );
}

function CalendarViewContent({
  selectedDates,
  defaultSelectedDates = [],
  onSelectedDatesChange,
  selectionMode = "single",
  displayDate,
  defaultDisplayDate,
  onDisplayDateChange,
  displayMode,
  defaultDisplayMode = "month",
  onDisplayModeChange,
  minDate,
  maxDate,
  isDateUnavailable,
  locale = "en-US",
  calendarIdentifier = "gregory",
  firstDayOfWeek,
  isGroupLabelVisible = true,
  isOutOfScopeEnabled = true,
  isTodayHighlighted = true,
  isResetEnabled = false,
  resetLabel = "Clear selected dates",
  disabled = false,
  todayDate: _todayDate,
  currentDate,
  previousLabel = "Previous",
  nextLabel = "Next",
  getDisplayModeLabel = modeLabel,
  dir,
  className,
  onKeyDown,
  "aria-label": label = "Calendar",
  ...props
}: CalendarViewProps & { currentDate: string }) {
  const calendar = createCalendar(calendarIdentifier);
  const convert = (date: string) => toCalendar(parseDate(date), calendar);
  const current = convert(currentDate);
  const minimum = minDate ? convert(minDate) : current.subtract({ years: 100 });
  const maximum = maxDate ? convert(maxDate) : current.add({ years: 100 });
  if (minimum.compare(maximum) > 0)
    throw new RangeError("CalendarView minDate must be on or before maxDate.");
  const clamp = (date: CalendarDate) =>
    date.compare(minimum) < 0
      ? minimum
      : date.compare(maximum) > 0
        ? maximum
        : date;
  const [localDates, setLocalDates] =
    useState<readonly string[]>(defaultSelectedDates);
  const dates = selectedDates ?? localDates;
  const selection =
    selectionMode === "none"
      ? []
      : selectionMode === "single"
        ? dates.slice(0, 1)
        : dates;
  const [localDisplay, setLocalDisplay] = useState(
    defaultDisplayDate ?? dates[0] ?? currentDate,
  );
  const page = clamp(convert(displayDate ?? localDisplay));
  const [localMode, setLocalMode] = useState(defaultDisplayMode);
  const mode = displayMode ?? localMode;
  const [focusDate, setFocusDate] = useState(page.toString());
  const focused = clamp(convert(focusDate));
  const root = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef(false);
  const lastWheel = useRef(Number.NEGATIVE_INFINITY);
  const titleId = useId();
  const direction =
    dir ??
    (new Intl.Locale(locale).maximize().script === "Arab" ||
    new Intl.Locale(locale).maximize().script === "Hebr"
      ? "rtl"
      : "ltr");
  const format = (date: CalendarDate, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, {
      ...options,
      calendar: calendarIdentifier,
      timeZone: "UTC",
    }).format(date.toDate("UTC"));
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const monthStart = startOfMonth(page);
  const yearStart = startOfYear(page);
  // Arithmetic stays within the active calendar, including leap months and eras.
  const decadeOffset = Math.min(page.year - 1, page.year % 10);
  const decadeStart = yearStart.subtract({ years: decadeOffset });
  const start =
    mode === "month"
      ? startOfWeek(monthStart, locale, firstDayOfWeek)
      : mode === "year"
        ? yearStart
        : decadeStart.subtract({ years: 1 });
  const columns = mode === "month" ? 7 : 4;
  const count = mode === "month" ? 42 : 16;
  const cells = Array.from({ length: count }, (_, i) =>
    start.add(
      mode === "month"
        ? { days: i }
        : mode === "year"
          ? { months: i }
          : { years: i },
    ),
  );
  const sameCell = (a: CalendarDate, b: CalendarDate) =>
    mode === "month"
      ? isSameDay(a, b)
      : mode === "year"
        ? isSameMonth(a, b)
        : isSameYear(a, b);
  const periodEnd = (date: CalendarDate) =>
    mode === "month"
      ? date
      : mode === "year"
        ? endOfMonth(date)
        : endOfYear(date);
  const outsideRange = (date: CalendarDate) =>
    periodEnd(date).compare(minimum) < 0 || date.compare(maximum) > 0;
  const tabCell =
    cells.find((date) => sameCell(date, focused) && !outsideRange(date)) ??
    cells.find((date) => !outsideRange(date));
  const title =
    mode === "month"
      ? format(page, { month: "long", year: "numeric" })
      : mode === "year"
        ? format(page, { year: "numeric" })
        : `${format(decadeStart, { year: "numeric" })} – ${format(decadeStart.add({ years: 9 }), { year: "numeric" })}`;

  const showDate = (date: CalendarDate, moveFocus = false) => {
    const next = clamp(date).toString();
    setFocusDate(next);
    pendingFocus.current = moveFocus;
    if (displayDate === undefined) setLocalDisplay(next);
    if (next !== page.toString()) onDisplayDateChange?.(next);
  };
  const showMode = (next: CalendarViewDisplayMode, moveFocus: boolean) => {
    pendingFocus.current = moveFocus;
    if (displayMode === undefined) setLocalMode(next);
    onDisplayModeChange?.(next);
  };
  const zoomOut = () => {
    if (mode !== "decade")
      showMode(mode === "month" ? "year" : "decade", false);
  };
  const activate = (date: CalendarDate) => {
    if (disabled || outsideRange(date)) return;
    if (mode !== "month") {
      showDate(date, true);
      showMode(mode === "decade" ? "year" : "month", true);
      return;
    }
    const iso = date.toString();
    if (selectionMode === "none" || isDateUnavailable?.(iso)) return;
    const next = selection.includes(iso)
      ? selection.filter((item) => item !== iso)
      : selectionMode === "single"
        ? [iso]
        : [...selection, iso];
    if (selectedDates === undefined) setLocalDates(next);
    onSelectedDatesChange?.(next);
  };
  const step = (date: CalendarDate, amount: number) =>
    date.add(
      mode === "month"
        ? { months: amount }
        : { years: amount * (mode === "decade" ? 10 : 1) },
    );
  const canNavigate = (amount: number) => {
    const target = step(page, amount);
    const first =
      mode === "month"
        ? startOfMonth(target)
        : mode === "year"
          ? startOfYear(target)
          : startOfYear(target).subtract({
              years: Math.min(target.year - 1, target.year % 10),
            });
    const last =
      mode === "month"
        ? endOfMonth(target)
        : mode === "year"
          ? endOfYear(target)
          : endOfYear(first.add({ years: 9 }));
    return first.compare(maximum) <= 0 && last.compare(minimum) >= 0;
  };
  // Use a non-passive listener so calendar paging does not scroll its parent too.
  // Rebind after rendering to use the latest controlled navigation state.
  useEffect(() => {
    const grid = root.current?.querySelector("table");
    const wheel = (event: WheelEvent) => {
      if (
        disabled ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        Math.abs(event.deltaY) < 4
      )
        return;
      const amount = event.deltaY > 0 ? 1 : -1;
      if (!canNavigate(amount)) return;
      event.preventDefault();
      if (event.timeStamp - lastWheel.current < 300) return;
      lastWheel.current = event.timeStamp;
      showDate(step(page, amount));
    };
    grid?.addEventListener("wheel", wheel, { passive: false });
    return () => grid?.removeEventListener("wheel", wheel);
  });
  useLayoutEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    root.current
      ?.querySelector<HTMLButtonElement>('[data-calendar-cell][tabindex="0"]')
      ?.focus();
  });

  const handleKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    date: CalendarDate,
  ) => {
    if (disabled || event.altKey || event.metaKey) return;
    let next: CalendarDate | undefined;
    const horizontal = direction === "rtl" ? -1 : 1;
    let delta = 0;
    if (event.key === "ArrowLeft") delta = -horizontal;
    if (event.key === "ArrowRight") delta = horizontal;
    if (event.key === "ArrowUp" && event.ctrlKey) {
      event.preventDefault();
      showMode(mode === "month" ? "year" : "decade", true);
      return;
    }
    if (event.key === "ArrowDown" && event.ctrlKey && mode !== "month") {
      event.preventDefault();
      activate(date);
      return;
    }
    if (event.key === "ArrowUp") delta = -columns;
    if (event.key === "ArrowDown") delta = columns;
    if (delta)
      next = date.add(
        mode === "month"
          ? { days: delta }
          : mode === "year"
            ? { months: delta }
            : { years: delta },
      );
    if (event.key === "Home")
      next =
        mode === "month"
          ? startOfMonth(date)
          : mode === "year"
            ? startOfYear(date)
            : decadeStart;
    if (event.key === "End")
      next =
        mode === "month"
          ? endOfMonth(date)
          : mode === "year"
            ? startOfMonth(endOfYear(date))
            : decadeStart.add({ years: 9 });
    if (event.key === "PageUp" || event.key === "PageDown") {
      const amount = event.key === "PageUp" ? -1 : 1;
      next =
        event.ctrlKey && mode === "month"
          ? date.add({ years: amount })
          : step(date, amount);
    }
    if (next) {
      event.preventDefault();
      showDate(next, true);
    }
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: A named widget group is not a form fieldset.
    <div
      {...props}
      role="group"
      ref={root}
      dir={direction}
      lang={locale}
      aria-label={label}
      aria-disabled={disabled || undefined}
      data-slot="calendar-view"
      data-display-mode={mode}
      data-calendar={calendarIdentifier}
      data-display-date={page.toString()}
      className={cn(
        "w-[314px] max-w-full overflow-hidden rounded-lg border border-foreground/10 bg-background text-sm text-foreground",
        className,
      )}
      onKeyDown={(event) => {
        onKeyDown?.(event);
      }}
    >
      <div className="flex h-[50px] items-center gap-1 px-2">
        <Button
          type="button"
          disabled={disabled || mode === "decade"}
          aria-label={getDisplayModeLabel(mode === "month" ? "year" : "decade")}
          onClick={zoomOut}
          className={clsxLite(chrome, "me-auto px-2 font-medium")}
        >
          {title}
        </Button>
        {isResetEnabled && (
          <Button
            type="button"
            disabled={disabled}
            aria-label={resetLabel}
            onClick={() => {
              if (selectedDates === undefined) setLocalDates([]);
              onSelectedDatesChange?.([]);
            }}
            className={clsxLite(chrome, "w-8 text-foreground/60")}
          >
            <SegoeIcon icon="Cancel" size={12} />
          </Button>
        )}
        <Button
          type="button"
          disabled={disabled || !canNavigate(-1)}
          aria-label={previousLabel}
          onClick={() => showDate(step(page, -1))}
          className={clsxLite(chrome, "w-8")}
        >
          <SegoeIcon icon="ChevronUp" size={12} />
        </Button>
        <Button
          type="button"
          disabled={disabled || !canNavigate(1)}
          aria-label={nextLabel}
          onClick={() => showDate(step(page, 1))}
          className={clsxLite(chrome, "w-8")}
        >
          <SegoeIcon icon="ChevronDown" size={12} />
        </Button>
      </div>
      <span
        id={titleId}
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {title}
      </span>
      {/* biome-ignore lint/a11y/useSemanticElements: Arrow-key navigation makes this semantic table an interactive ARIA grid. */}
      <table
        // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: This table implements keyboard grid navigation.
        role="grid"
        aria-labelledby={titleId}
        aria-multiselectable={selectionMode === "multiple" || undefined}
        aria-readonly={selectionMode === "none" || undefined}
        className="block h-[303px] w-full border-collapse border-t border-foreground/5 px-0.5"
      >
        {mode === "month" && (
          <thead className="block">
            <tr className="grid h-[38px] grid-cols-7">
              {cells.slice(0, 7).map((date) => (
                <th
                  key={date.toString()}
                  scope="col"
                  aria-label={format(date, { weekday: "long" })}
                  className="flex items-center justify-center text-xs font-normal"
                >
                  {format(date, { weekday: "short" })}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody
          key={`${mode}-${start.toString()}-${calendarIdentifier}`}
          className="block motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300 motion-safe:ease-out"
        >
          {Array.from({ length: count / columns }, (_, row) => (
            <tr
              key={cells[row * columns].toString()}
              className={clsxLite(
                "grid",
                mode === "month" ? "grid-cols-7" : "grid-cols-4",
              )}
            >
              {cells.slice(row * columns, (row + 1) * columns).map((date) => {
                const iso = date.toString();
                const selected = mode === "month" && selection.includes(iso);
                const isCurrent = sameCell(date, current);
                const outOfScope =
                  mode === "month"
                    ? !isSameMonth(date, page)
                    : mode === "year"
                      ? !isSameYear(date, page)
                      : date.compare(decadeStart) < 0 ||
                        date.compare(decadeStart.add({ years: 10 })) >= 0;
                const unavailable =
                  disabled ||
                  outsideRange(date) ||
                  (mode === "month" && !!isDateUnavailable?.(iso));
                const groupLabel =
                  isGroupLabelVisible &&
                  (mode === "month"
                    ? date.day === 1
                    : mode === "year"
                      ? date.month === 1
                      : false);
                return (
                  // biome-ignore lint/a11y/useSemanticElements lint/a11y/useFocusableInteractive: Grid cells expose selection; their child buttons receive keyboard focus.
                  <td
                    // biome-ignore lint/a11y/noNoninteractiveElementToInteractiveRole: This cell belongs to an interactive calendar grid.
                    role="gridcell"
                    key={iso}
                    aria-selected={
                      mode === "month" && selectionMode !== "none"
                        ? selected
                        : undefined
                    }
                    aria-disabled={unavailable || undefined}
                    className="min-w-0 p-0"
                  >
                    <Button
                      type="button"
                      data-calendar-cell=""
                      data-date={iso}
                      data-out-of-scope={outOfScope || undefined}
                      data-selected={selected || undefined}
                      disabled={unavailable}
                      focusableWhenDisabled={!disabled}
                      tabIndex={
                        !disabled && tabCell && sameCell(date, tabCell) ? 0 : -1
                      }
                      aria-label={format(
                        date,
                        mode === "month"
                          ? { dateStyle: "full" }
                          : mode === "year"
                            ? { month: "long", year: "numeric" }
                            : { year: "numeric" },
                      )}
                      aria-current={
                        isCurrent && mode === "month" ? "date" : undefined
                      }
                      onFocus={() => setFocusDate(clamp(date).toString())}
                      onClick={() => activate(date)}
                      onKeyDown={(event) => {
                        if (!event.defaultPrevented) handleKey(event, date);
                      }}
                      className={clsxLite(
                        "relative flex w-full flex-col items-center justify-center rounded-sm outline-offset-[-2px] before:pointer-events-none before:absolute before:rounded-full before:border focus-visible:outline-2 focus-visible:outline-foreground data-disabled:text-foreground/35",
                        mode === "month"
                          ? "h-11 before:inset-[3px]"
                          : "h-[75.5px] before:inset-2",
                        selected
                          ? "before:border-primary"
                          : "before:border-transparent",
                        !unavailable &&
                          !(isCurrent && isTodayHighlighted) &&
                          "hover:before:bg-foreground/4 active:before:bg-foreground/3",
                        outOfScope &&
                          isOutOfScopeEnabled &&
                          !selected &&
                          "text-foreground/45",
                        isCurrent &&
                          isTodayHighlighted &&
                          "text-primary-foreground before:bg-primary hover:before:bg-primary-hover active:before:bg-primary-active",
                        selected &&
                          isCurrent &&
                          isTodayHighlighted &&
                          "before:ring-1 before:ring-inset before:ring-primary-foreground",
                        unavailable && mode === "month" && "line-through",
                      )}
                    >
                      {groupLabel && (
                        <span
                          aria-hidden="true"
                          className="absolute top-0.5 z-10 max-w-full truncate px-0.5 text-[9px] leading-3"
                        >
                          {format(
                            date,
                            mode === "month"
                              ? { month: "short" }
                              : { year: "numeric" },
                          )}
                        </span>
                      )}
                      <span
                        className={clsxLite(
                          "relative max-w-full truncate px-0.5",
                          groupLabel && "translate-y-1",
                        )}
                      >
                        {mode === "month"
                          ? number.format(date.day)
                          : format(
                              date,
                              mode === "year"
                                ? { month: "short" }
                                : { year: "numeric" },
                            )}
                      </span>
                    </Button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
