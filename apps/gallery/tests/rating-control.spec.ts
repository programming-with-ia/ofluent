import { expect, test } from "@playwright/test";

test("RatingControl navigation, hover preview, selection, clearing, and keyboard input", async ({
  page,
}) => {
  await page.goto("/demo/button");
  await page.getByRole("button", { name: "Basic input", exact: true }).click();
  await page
    .getByRole("region", { name: "Basic input", exact: true })
    .getByRole("link", { name: "RatingControl", exact: true })
    .click();
  await expect(page).toHaveURL(/\/demo\/ratingControl$/);
  const group = page.getByRole("radiogroup", {
    name: "Simple rating",
    exact: true,
  });
  const control = group.locator("..");
  const third = group.getByRole("radio", { name: "3 out of 5", exact: true });
  await third.hover();
  await expect(control).toHaveAttribute("data-value", "");
  await expect(third.locator('[data-slot="rating-fill"]')).toHaveCSS(
    "width",
    "16px",
  );
  await third.click();
  await expect(third).toBeChecked();
  await third.click();
  await expect(third).toBeChecked();
  await page.getByRole("switch", { name: "Is Clear Enabled" }).click();
  await third.click();
  await expect(group.getByRole("radio", { checked: true })).toHaveCount(0);
  await third.click();
  await third.focus();
  await page.keyboard.press("ArrowRight");
  await expect(group.getByRole("radio", { name: "4 out of 5" })).toBeChecked();
  await page.keyboard.press("Home");
  await expect(group.getByRole("radio", { name: "1 out of 5" })).toBeChecked();
  await page.keyboard.press("End");
  await expect(group.getByRole("radio", { name: "5 out of 5" })).toBeChecked();
  await page.keyboard.press("Delete");
  await expect(group.getByRole("radio", { checked: true })).toHaveCount(0);
  await third.focus();
  await page.keyboard.press("Space");
  await expect(third).toBeChecked();
  await page.keyboard.press("Space");
  await expect(third).not.toBeChecked();
});

test("Placeholder fractions give way to personal ratings and return after clearing", async ({
  page,
}) => {
  await page.goto("/demo/ratingControl");
  const group = page.getByRole("radiogroup", {
    name: "Rating with placeholder",
    exact: true,
  });
  const third = group.getByRole("radio", { name: "3 out of 5" });
  const fill = third.locator('[data-slot="rating-fill"]');
  await expect(fill).toHaveCSS("width", "8px");
  const fourth = group.getByRole("radio", { name: "4 out of 5" });
  await fourth.hover();
  await expect(fill).toHaveCSS("width", "16px");
  await page
    .getByRole("heading", { name: "RatingControl", exact: true })
    .hover();
  await expect(fill).toHaveCSS("width", "8px");
  await fourth.click();
  await expect(group.locator("..")).toHaveAttribute("data-value", "4");
  await fourth.click();
  await page
    .getByRole("heading", { name: "RatingControl", exact: true })
    .hover();
  await expect(fill).toHaveCSS("width", "8px");
  const slider = page.getByRole("slider", { name: "Placeholder value" });
  await slider.focus();
  await page.keyboard.press("ArrowRight");
  await expect(fill).toHaveCSS("width", "16px");
});

test("Read-only, disabled, custom icons, and narrow high-contrast ratings", async ({
  page,
}) => {
  await page.goto("/demo/ratingControl");
  const group = page.getByRole("radiogroup", {
    name: "Simple rating",
    exact: true,
  });
  await group.getByRole("radio", { name: "2 out of 5" }).click();
  await page.getByRole("switch", { name: "Is Read Only" }).click();
  await expect(group).toHaveCount(0);
  await expect(
    page.getByRole("img", { name: "Simple rating: 2 out of 5", exact: true }),
  ).toBeVisible();
  await page.getByRole("switch", { name: "Is Read Only" }).click();
  await page.getByRole("switch", { name: "Is Enabled" }).click();
  const first = group.getByRole("radio", { name: "1 out of 5" });
  await expect(first).toHaveAttribute("aria-disabled", "true");
  await first.dispatchEvent("click");
  await expect(group.getByRole("radio", { name: "2 out of 5" })).toBeChecked();
  await expect(
    page.getByRole("img", {
      name: "Community rating: 3.5 out of 5",
      exact: true,
    }),
  ).toBeVisible();
  const hearts = page.getByRole("radiogroup", {
    name: "Heart rating",
    exact: true,
  });
  await expect(hearts.locator('[data-icon="HeartFill"]')).toHaveCount(5);
  await hearts.getByRole("radio", { name: "5 out of 5" }).click();
  await expect(hearts.getByRole("radio", { name: "5 out of 5" })).toBeChecked();
  const ten = page.getByRole("radiogroup", {
    name: "Ten point rating",
    exact: true,
  });
  await expect(ten.getByRole("radio")).toHaveCount(10);
  await page.setViewportSize({ width: 390, height: 844 });
  for (const dark of [false, true]) {
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      dark,
    );
    for (const control of await page
      .locator('[data-slot="rating-control"]')
      .all()) {
      expect(
        await control.evaluate((node) => node.scrollWidth <= node.clientWidth),
      ).toBe(true);
    }
  }
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await expect(hearts.getByRole("radio", { name: "5 out of 5" })).toBeChecked();
});
