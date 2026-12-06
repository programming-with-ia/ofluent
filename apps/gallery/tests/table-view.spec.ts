import { expect, test } from "@playwright/test";

test("selecting table rows preserves column widths and keeps narrow layouts contained", async ({
  page,
}) => {
  await page.goto("/demo/table");
  const container = page.locator("#listview");
  const viewport = container.locator('[data-slot="scroll-area-viewport"]');
  const table = container.locator("table");
  const rows = table.locator("tbody tr");
  const measure = () =>
    table.evaluate((element) => ({
      width: element.getBoundingClientRect().width,
      cells: Array.from(
        element.querySelectorAll("tbody tr:first-child td"),
        (cell) => ({
          x: cell.getBoundingClientRect().x,
          width: cell.getBoundingClientRect().width,
        }),
      ),
    }));

  await expect(rows).toHaveCount(25);
  const before = await measure();
  await rows.first().click();
  await expect(rows.first()).toHaveAttribute("aria-selected", "true");
  expect(await measure()).toEqual(before);
  await rows.nth(1).click({ modifiers: ["Shift"] });
  await expect(table.locator('tr[aria-selected="true"]')).toHaveCount(2);
  expect(await measure()).toEqual(before);
  expect(
    await rows
      .first()
      .evaluate((row) => getComputedStyle(row, "::before").content),
  ).toBe("none");
  expect(
    await rows
      .first()
      .locator("td")
      .first()
      .evaluate((cell) => getComputedStyle(cell, "::before").content),
  ).toBe('""');

  await rows.first().locator("td").last().hover();
  await page.mouse.down();
  try {
    expect(await measure()).toEqual(before);
    expect(
      await rows
        .first()
        .evaluate((row) => getComputedStyle(row, "::before").content),
    ).toBe("none");
    expect(
      await rows
        .first()
        .locator("td")
        .first()
        .evaluate((cell) => getComputedStyle(cell, "::before").scale),
    ).toBe("1 0.75");
  } finally {
    await page.mouse.up();
  }

  await viewport.evaluate((element) => {
    element.scrollTop = 200;
  });
  await expect
    .poll(() => viewport.evaluate((element) => element.scrollTop))
    .toBe(200);
  const header = table.locator("thead tr");
  await expect
    .poll(async () => {
      const viewportBox = await viewport.boundingBox();
      const headerBox = await header.boundingBox();
      return Math.abs((headerBox?.y ?? 0) - (viewportBox?.y ?? 0));
    })
    .toBeLessThan(2);
  await expect(
    container.locator('[data-slot="scrollbar"][data-orientation="vertical"]'),
  ).toBeAttached();
  await viewport.focus();
  await viewport.press("End");
  await expect(rows.last()).toHaveAttribute("aria-selected", "true");
  await expect(rows.last()).toBeInViewport();

  await page.setViewportSize({ width: 375, height: 800 });
  await expect
    .poll(() =>
      viewport.evaluate((element) => ({
        contained: element.getBoundingClientRect().right <= window.innerWidth,
        scrolls: element.scrollWidth > element.clientWidth,
      })),
    )
    .toEqual({ contained: true, scrolls: true });
  await expect(
    container.locator('[data-slot="scrollbar"][data-orientation="horizontal"]'),
  ).toBeAttached();
  await viewport.evaluate((element) => {
    element.scrollLeft = 80;
  });
  await expect
    .poll(() => viewport.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);
});
