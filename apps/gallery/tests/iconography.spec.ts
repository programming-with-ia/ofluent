import { expect, test } from "@playwright/test";

test("icon catalog searches tags and Unicode, selects icons, and copies values", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value: string) => {
          document.documentElement.dataset.copied = value;
        },
      },
    });
  });
  await page.goto("/demo/iconography");
  await expect(
    page.getByRole("heading", { name: "Iconography", exact: true }),
  ).toBeVisible();
  const results = page.getByRole("region", { name: "Icon results" });
  await expect(results.getByRole("status")).toHaveText("1,489 icons found");
  const firstTile = results.locator("button[aria-pressed]").first();
  const tileBounds = await firstTile.boundingBox();
  expect(tileBounds?.width).toBe(96);
  expect(tileBounds?.height).toBe(96);
  const panelBounds = await page
    .getByRole("region", { name: "Selected icon" })
    .boundingBox();
  expect(panelBounds?.width).toBe(334);
  expect(
    await page.locator("#main").evaluate((node) => ({
      fits: node.scrollHeight <= node.clientHeight,
      outerScrollAreas: node.querySelectorAll(
        ":scope > [data-slot=scroll-area]",
      ).length,
    })),
  ).toEqual({ fits: true, outerScrollAreas: 0 });
  await expect(results.locator("button[aria-pressed]")).toHaveCount(1489);
  const viewport = results.locator('[data-slot="scroll-area-viewport"]');
  await viewport.evaluate((node) => node.scrollTo({ top: 500 }));
  await expect
    .poll(() => viewport.evaluate((node) => node.scrollTop))
    .toBeGreaterThan(0);
  const search = page.getByRole("textbox", { name: "Search icons" });
  await search.fill("wireless fidelity");
  await expect.poll(() => viewport.evaluate((node) => node.scrollTop)).toBe(0);
  await expect(
    results.getByRole("button", { name: "Wifi", exact: true }),
  ).toBeVisible();
  await search.fill("U+EB0F");
  const stock = results.getByRole("button", { name: "StockUp", exact: true });
  await expect(stock).toHaveAttribute("aria-pressed", "true");
  await stock.focus();
  await page.keyboard.press("Enter");
  await expect(stock).toHaveAttribute("aria-pressed", "true");
  const details = page.getByRole("region", { name: "Selected icon" });
  await expect(details.getByRole("heading")).toHaveText("StockUp");
  for (const [button, value] of [
    ["Copy JSX", '<SegoeIcon icon="StockUp" />'],
    ["Copy Unicode", "\\ueb0f"],
    ["Copy glyph", "\ueb0f"],
  ]) {
    await details.getByRole("button", { name: button, exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-copied", value);
  }
  await search.fill("ChatSparkle");
  await expect(results.getByRole("status")).toHaveText("0 icons found");
  await search.fill("no-such-icon-xyz");
  await expect(results.getByRole("status")).toHaveText("0 icons found");
});

test("copy failure provides a manual fallback and the icon page fits mobile", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async () => {
          throw new Error("Denied");
        },
      },
    });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo/iconography");
  await page.getByRole("button", { name: "Copy JSX", exact: true }).click();
  await expect(
    page.getByText("Copy failed. Select the text below and copy it manually."),
  ).toBeVisible();
  expect(
    await page
      .locator("#main")
      .evaluate(
        (node) =>
          node.scrollWidth <= node.clientWidth &&
          node.scrollHeight <= node.clientHeight,
      ),
  ).toBe(true);
});

test("icon selection adds a ring without changing the card fill in either theme", async ({
  page,
}) => {
  await page.goto("/demo/iconography");
  const tiles = page
    .getByRole("region", { name: "Icon results" })
    .locator("button[aria-pressed]");
  for (const dark of [false, true]) {
    await page
      .locator("html")
      .evaluate((node, dark) => node.classList.toggle("dark", dark), dark);
    await page.getByRole("textbox", { name: "Search icons" }).focus();
    const readStyle = (node: Element) => ({
      background: getComputedStyle(node).backgroundColor,
      color: getComputedStyle(node).color,
      shadow: getComputedStyle(node).boxShadow,
    });
    const before = await tiles.nth(1).evaluate(readStyle);
    await tiles.nth(1).focus();
    await page.keyboard.press("Enter");
    await page.getByRole("textbox", { name: "Search icons" }).focus();
    await expect(tiles.nth(1)).toHaveAttribute("aria-pressed", "true");
    await expect(tiles.first()).toHaveAttribute("aria-pressed", "false");
    const after = await tiles.nth(1).evaluate(readStyle);
    expect(after.background).toBe(before.background);
    expect(after.color).toBe(before.color);
    expect(after.shadow).not.toBe(before.shadow);
    await tiles.first().focus();
    await page.keyboard.press("Enter");
  }
});
