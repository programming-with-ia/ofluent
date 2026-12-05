import { expect, test } from "@playwright/test";

test("segmented text and icon tabs slide their selection and switch panels", async ({
  page,
}) => {
  await page.goto("/demo/tabs");
  for (const name of [
    "Segmented text",
    "Segmented icons",
    "Segmented text and icons",
    "Toggle text",
    "Toggle icons",
    "Toggle text and icons",
  ]) {
    const list = page.getByRole("tablist", { name, exact: true });
    const indicator = list.locator('[data-slot="tabs-indicator"]');
    await expect(indicator).toBeVisible();
    const initial = await indicator.boundingBox();
    const album = list.getByRole("tab", { name: "Album", exact: true });
    await expect(album).toHaveCSS("padding-top", "6px");
    await expect(album).toHaveCSS("padding-bottom", "6px");
    await expect(album).toHaveCSS("padding-left", "12px");
    await expect(album).toHaveCSS("padding-right", "12px");
    await album.click();
    await expect(album).toHaveAttribute("aria-selected", "true");
    await expect(
      list.locator("..").getByRole("tabpanel", { name: "Album", exact: true }),
    ).toHaveText("album Interface");
    await expect
      .poll(async () => {
        const selected = await album.boundingBox();
        const box = await indicator.boundingBox();
        return Math.abs((box?.x ?? 0) - (selected?.x ?? 0));
      })
      .toBeLessThan(1);
    const settled = await indicator.boundingBox();
    expect(settled?.x).toBeGreaterThan(initial?.x ?? 0);
    const selected = await album.boundingBox();
    expect(settled?.width).toBeCloseTo(selected?.width ?? 0, 0);
  }
});

test("segmented tabs respect reduced motion and keyboard activation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/tabs");
  const list = page.getByRole("tablist", {
    name: "Segmented text",
    exact: true,
  });
  const song = list.getByRole("tab", { name: "Song", exact: true });
  const album = list.getByRole("tab", { name: "Album", exact: true });
  await song.focus();
  await song.press("ArrowRight");
  await expect(album).toBeFocused();
  await album.press("Enter");
  await expect(album).toHaveAttribute("aria-selected", "true");
  expect(
    await list
      .locator('[data-slot="tabs-indicator"]')
      .evaluate((element) => element.getAnimations().length),
  ).toBe(0);
});

test("pivot stretches in both directions and settles beneath the selected tab", async ({
  page,
}) => {
  await page.goto("/demo/tabs");
  const pink = page.getByRole("tab", { name: "Pink", exact: true });
  const blue = page.getByRole("tab", { name: "PowderBlue", exact: true });
  const indicator = pink.locator("..").locator('[data-slot="tabs-indicator"]');
  await expect(indicator).toBeVisible();

  for (const tab of [blue, pink]) {
    await tab.click();
    const geometry = await indicator.evaluate((element) => {
      const animation = element.getAnimations()[0];
      if (!animation) throw new Error("Expected a pivot animation");
      animation.pause();
      animation.currentTime = 200;
      const stretched = element.getBoundingClientRect().width;
      animation.finish();
      const settled = element.getBoundingClientRect();
      return {
        stretched,
        width: settled.width,
        center: settled.x + settled.width / 2,
      };
    });
    const tabBox = await tab.boundingBox();
    expect(tabBox).not.toBeNull();
    expect(geometry.stretched).toBeGreaterThan(40);
    expect(geometry.width).toBeCloseTo(20, 1);
    expect(geometry.center).toBeCloseTo(
      (tabBox?.x ?? 0) + (tabBox?.width ?? 0) / 2,
      0,
    );
    await expect(tab).toHaveAttribute("aria-selected", "true");
  }
});

test("pivot respects reduced motion and keyboard selection", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/tabs");
  const pink = page.getByRole("tab", { name: "Pink", exact: true });
  const plum = page.getByRole("tab", { name: "Plum", exact: true });
  await pink.focus();
  await pink.press("ArrowRight");
  await expect(plum).toBeFocused();
  await plum.press("Enter");
  await expect(plum).toHaveAttribute("aria-selected", "true");
  const indicator = pink.locator("..").locator('[data-slot="tabs-indicator"]');
  expect(
    await indicator.evaluate((element) => element.getAnimations().length),
  ).toBe(0);
  await expect(
    page.getByText("`Plum` is the current-tab", { exact: true }),
  ).toBeVisible();
});
