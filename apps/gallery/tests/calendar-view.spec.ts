import { expect, type Page, test } from "@playwright/test";

const choose = async (page: Page, label: string, option: string) => {
  await page.getByRole("combobox", { name: label, exact: true }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
};

test("leap-day selection, controlled clearing, blackout dates, and inclusive limits", async ({
  page,
}) => {
  await page.goto("/demo/calendarView");
  const calendar = page.getByRole("group", { name: "Booking calendar" });
  const cell = (date: string) =>
    calendar.locator(`button[data-date="${date}"]`);
  const leap = cell("2024-02-29");
  await expect(leap.locator("..")).toHaveAttribute("aria-selected", "true");
  await leap.click();
  await expect(page.getByRole("status")).toHaveText("Selected dates: None");
  await page
    .getByRole("button", { name: "Show leap day", exact: true })
    .click();
  await expect(calendar).toHaveAttribute("data-display-date", "2024-02-29");
  await expect(leap).toBeVisible();
  await leap.click();
  await cell("2024-02-10").click();
  await expect(page.getByRole("status")).toHaveText(
    "Selected dates: 2024-02-29, 2024-02-10",
  );
  await expect(cell("2024-02-09")).toBeDisabled();
  await expect(cell("2024-02-20")).toBeDisabled();
  await cell("2024-02-20").dispatchEvent("click");
  await expect(page.getByRole("status")).not.toContainText("2024-02-20");
  await expect(
    calendar.getByRole("button", { name: "Previous", exact: true }),
  ).toBeDisabled();
  await calendar.getByRole("button", { name: "Next", exact: true }).click();
  await expect(cell("2024-03-20")).toBeEnabled();
  await expect(cell("2024-03-21")).toBeDisabled();
  await expect(
    calendar.getByRole("button", { name: "Next", exact: true }),
  ).toBeDisabled();
  await page
    .getByRole("button", { name: "Clear selection", exact: true })
    .click();
  await expect(page.getByRole("status")).toHaveText("Selected dates: None");
});

test("keyboard focus crosses months without selecting and survives view transitions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/calendarView");
  const calendar = page.getByRole("group", { name: "Booking calendar" });
  const cell = (date: string) =>
    calendar.locator(`button[data-date="${date}"]`);
  await cell("2024-02-29").focus();
  await page.keyboard.press("ArrowRight");
  await expect(cell("2024-03-01")).toBeFocused();
  await expect(page.getByRole("status")).toHaveText(
    "Selected dates: 2024-02-29",
  );
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toContainText("2024-03-01");
  await page.keyboard.press("PageUp");
  await expect(cell("2024-02-10")).toBeFocused();
  await page.keyboard.press("End");
  await expect(cell("2024-02-29")).toBeFocused();
  await page.keyboard.press("Control+ArrowUp");
  await expect(calendar).toHaveAttribute("data-display-mode", "year");
  await expect(
    calendar.locator('[data-calendar-cell][tabindex="0"]'),
  ).toBeFocused();
  await page.keyboard.press("Control+ArrowUp");
  await expect(calendar).toHaveAttribute("data-display-mode", "decade");
  await page.keyboard.press("Enter");
  await expect(calendar).toHaveAttribute("data-display-mode", "year");
  await page.keyboard.press("Enter");
  await expect(calendar).toHaveAttribute("data-display-mode", "month");
  await expect(
    calendar.locator('[data-calendar-cell][tabindex="0"]'),
  ).toBeFocused();
  await calendar.getByRole("grid").hover();
  await page.mouse.wheel(0, 160);
  await expect(calendar).toHaveAttribute("data-display-date", /^2024-03-/);
});

test("selection modes, locale week starts, RTL arrows, and all supported calendar systems", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/demo/calendarView");
  const calendar = page.getByRole("group", { name: "Example calendar" });
  const current = calendar.locator('[aria-current="date"]');
  await current.click();
  await expect(calendar.locator('[aria-selected="true"]')).toHaveCount(1);
  await choose(page, "SelectionMode", "None");
  await current.click();
  await expect(calendar.locator('[aria-selected="true"]')).toHaveCount(0);
  await choose(page, "SelectionMode", "Multiple");
  await current.click();
  const days = calendar.locator(
    '[data-calendar-cell]:not([aria-disabled="true"])',
  );
  await days.nth(10).click();
  await days.nth(11).click();
  await expect(calendar.locator('[aria-selected="true"]')).toHaveCount(2);
  await choose(page, "SelectionMode", "Single");
  await expect(calendar.locator('[aria-selected="true"]')).toHaveCount(1);
  await choose(page, "Language", "English (United Kingdom)");
  await expect(calendar.getByRole("columnheader").first()).toHaveAccessibleName(
    "Monday",
  );
  await choose(page, "Language", "العربية");
  await expect(calendar).toHaveAttribute("dir", "rtl");
  const before = await days.nth(15).getAttribute("data-date");
  await days.nth(15).focus();
  await page.keyboard.press("ArrowLeft");
  const after = await calendar
    .locator("[data-calendar-cell]:focus")
    .getAttribute("data-date");
  expect(Date.parse(after ?? "") - Date.parse(before ?? "")).toBe(86400000);
  await choose(page, "Language", "English (United States)");
  const calendars = [
    ["Hebrew", "hebrew"],
    ["Hijri (civil)", "islamic-civil"],
    ["Hijri (tabular)", "islamic-tbla"],
    ["UmAlQura", "islamic-umalqura"],
    ["Japanese", "japanese"],
    ["Persian", "persian"],
    ["Taiwan", "roc"],
    ["Thai (Buddhist)", "buddhist"],
    ["Indian", "indian"],
    ["Coptic", "coptic"],
    ["Ethiopic", "ethiopic"],
    ["Ethiopic Amete Alem", "ethioaa"],
    ["Gregorian", "gregory"],
  ];
  for (const [label, identifier] of calendars) {
    await choose(page, "CalendarIdentifier", label);
    await expect(calendar).toHaveAttribute("data-calendar", identifier);
    await expect(calendar.getByRole("gridcell")).toHaveCount(42);
    await calendar
      .getByRole("button", { name: "Choose month", exact: true })
      .click();
    await expect(calendar.getByRole("gridcell")).toHaveCount(16);
    await calendar.locator('[data-calendar-cell][tabindex="0"]').click();
    await expect(calendar).toHaveAttribute("data-display-mode", "month");
  }
  expect(errors).toEqual([]);
});

test("reset action, circular highlights, disabled interaction, and narrow layouts", async ({
  page,
}) => {
  await page.goto("/demo/calendarView");
  const calendar = page.getByRole("group", { name: "Example calendar" });
  const current = calendar.locator('[aria-current="date"]');
  await current.click();
  const selected = current.locator("..");
  await expect(selected).toHaveAttribute("aria-selected", "true");
  const highlight = await current.evaluate((node) => {
    const style = getComputedStyle(node, "::before");
    return {
      borderColor: style.borderColor,
      borderRadius: style.borderRadius,
      background: style.backgroundColor,
    };
  });
  expect(highlight.borderColor).not.toBe("rgba(0, 0, 0, 0)");
  expect(Number.parseFloat(highlight.borderRadius)).toBeGreaterThan(100);
  expect(highlight.background).not.toBe("rgba(0, 0, 0, 0)");
  await page
    .getByRole("switch", { name: "IsResetEnabled", exact: true })
    .click();
  await calendar
    .getByRole("button", { name: "Choose month", exact: true })
    .click();
  await calendar
    .getByRole("button", { name: "Clear selected dates", exact: true })
    .click();
  await calendar.locator('[data-calendar-cell][tabindex="0"]').click();
  await expect(calendar.locator('[aria-selected="true"]')).toHaveCount(0);
  await current.click();
  await page.getByRole("switch", { name: "IsEnabled", exact: true }).click();
  await expect(current).toBeDisabled();
  await current.dispatchEvent("click");
  await expect(selected).toHaveAttribute("aria-selected", "true");
  await expect(
    calendar.locator('[data-calendar-cell][tabindex="0"]'),
  ).toHaveCount(0);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(calendar).toBeVisible();
  expect(
    await calendar.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true);
});
