import { expect, test } from "@playwright/test";

test("pips and FlipView keep selection synchronized in both directions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/demo/pipsPager");
  const pager = page.getByRole("navigation", { name: "Landscape pages" });
  const view = page.getByRole("region", { name: "Landscape gallery" });
  await expect(pager.locator('[aria-current="page"]')).toHaveAccessibleName(
    "Page 1",
  );
  await pager.getByRole("button", { name: "Page 3", exact: true }).click();
  await expect(view).toHaveAttribute("data-selected-index", "2");
  await view.focus();
  await view.press("ArrowRight");
  await expect(pager.locator('[aria-current="page"]')).toHaveAccessibleName(
    "Page 4",
  );
  await expect(view.locator('img[src*="LandscapeImage4"]')).toBeVisible();
  expect(
    await view
      .locator("img")
      .evaluateAll((images) =>
        images.every(
          (img) =>
            img instanceof HTMLImageElement &&
            img.complete &&
            img.naturalWidth > 0,
        ),
      ),
  ).toBe(true);
});

test("keyboard focus does not select until activation and the pip window scrolls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/pipsPager");
  const pager = page.getByRole("navigation", { name: "Example pages" });
  const first = pager.getByRole("button", { name: "Page 1", exact: true });
  await first.focus();
  await first.press("ArrowRight");
  await expect(
    pager.getByRole("button", { name: "Page 2", exact: true }),
  ).toBeFocused();
  await expect(first).toHaveAttribute("aria-current", "page");
  await page.keyboard.press("Space");
  await expect(pager).toHaveAttribute("data-selected-index", "1");
  await page.keyboard.press("End");
  await expect(
    pager.getByRole("button", { name: "Page 10", exact: true }),
  ).toBeFocused();
  await expect(pager).toHaveAttribute("data-selected-index", "1");
  await page.keyboard.press("Enter");
  await expect(pager).toHaveAttribute("data-selected-index", "9");
  await expect
    .poll(() =>
      pager
        .locator('[data-slot="pips-pager-viewport"]')
        .evaluate((node) => node.scrollLeft),
    )
    .toBe(60);
  await expect(pager.getByRole("button", { name: "Next page" })).toBeDisabled();
  await expect(pager.getByRole("button", { name: "Next page" })).toHaveCSS(
    "opacity",
    "0",
  );
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(
    pager.getByRole("button", { name: "Page 10", exact: true }),
  ).toBeFocused();
});

test("demo options change orientation, wrapping and arrow visibility", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/pipsPager");
  const pager = page.getByRole("navigation", { name: "Example pages" });
  const choose = async (label: string, option: string) => {
    await page.getByRole("combobox", { name: label, exact: true }).click();
    await page.getByRole("option", { name: option, exact: true }).click();
  };
  await choose("Wrap Mode", "Wrap");
  await pager.getByRole("button", { name: "Previous page" }).click();
  await expect(pager).toHaveAttribute("data-selected-index", "9");
  await pager.getByRole("button", { name: "Next page" }).click();
  await expect(pager).toHaveAttribute("data-selected-index", "0");
  await choose("Orientation", "Vertical");
  await expect(pager).toHaveAttribute("data-orientation", "vertical");
  await pager.getByRole("button", { name: "Page 1", exact: true }).focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(pager).toHaveAttribute("data-selected-index", "1");
  await choose("Previous Button Visibility", "Collapsed");
  await expect(
    pager.getByRole("button", { name: "Previous page" }),
  ).toHaveCount(0);
  await choose("Next Button Visibility", "VisibleOnPointerOver");
  await page.mouse.move(0, 0);
  await expect(pager.getByRole("button", { name: "Next page" })).toHaveCSS(
    "opacity",
    "0",
  );
  await pager.hover();
  await expect(pager.getByRole("button", { name: "Next page" })).toHaveCSS(
    "opacity",
    "1",
  );
  await page.mouse.move(0, 0);
  await pager.getByRole("button", { name: "Page 2", exact: true }).focus();
  await expect(pager.getByRole("button", { name: "Next page" })).toHaveCSS(
    "opacity",
    "1",
  );
});
