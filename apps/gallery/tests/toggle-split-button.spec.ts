import { expect, test } from "@playwright/test";

test("main button toggles with pointer, Space, and Enter independently of its menu", async ({
  page,
}) => {
  await page.goto("/demo/toggleSplitButton");
  const split = page.locator('[data-slot="toggle-split-button"]').first();
  const toggle = split.getByRole("button", { name: "Highlight", exact: true });
  const arrow = split.getByRole("button", {
    name: "Highlight color",
    exact: true,
  });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(split).toHaveAttribute("data-pressed", "");
  await page.keyboard.press("Space");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await page.keyboard.press("Tab");
  await expect(arrow).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByRole("menuitem", { name: "Blue", exact: true }),
  ).toHaveAttribute("aria-disabled", "true");
  const disabledItem = page.getByRole("menuitem", {
    name: "Blue",
    exact: true,
  });
  const disabledColor = await disabledItem.evaluate(
    (element) => getComputedStyle(element).color,
  );
  await disabledItem.hover();
  await expect(disabledItem).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.mouse.down();
  await expect(disabledItem).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(disabledItem).toHaveCSS("color", disabledColor);
  await page.mouse.up();
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(page.getByRole("status").first()).toHaveText(
    "Highlight color: Yellow",
  );
  await page.getByRole("menuitem", { name: "Green", exact: true }).hover();
  await expect(
    page.getByRole("menuitem", { name: "Green", exact: true }),
  ).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.getByRole("menuitem", { name: "Green", exact: true }).click();
  await expect(page.getByRole("status").first()).toHaveText(
    "Highlight color: Green",
  );
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(arrow).toBeFocused();

  await toggle.click();
  await arrow.click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(arrow).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

test("controlled state can change externally while menu choices preserve it", async ({
  page,
}) => {
  await page.goto("/demo/toggleSplitButton");
  const toggle = page.getByRole("button", {
    name: "Notifications",
    exact: true,
  });
  const arrow = page.getByRole("button", {
    name: "Notification options",
    exact: true,
  });
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("button", { name: "Turn off notifications", exact: true })
    .click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await arrow.click();
  await page
    .getByRole("menuitem", { name: "Mentions only", exact: true })
    .click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByRole("status").nth(1)).toHaveText(
    "Notifications off: Mentions only",
  );
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status").nth(1)).toHaveText(
    "Notifications on: Mentions only",
  );
});

test("disabled previews prevent both toggle and menu activation and preserve state", async ({
  page,
}) => {
  await page.goto("/demo/toggleSplitButton");
  const splits = page.locator('[data-slot="toggle-split-button"]');
  const switches = page.getByRole("switch", { name: "Disable control" });
  for (const control of await switches.all()) await control.check();
  for (const button of await splits.getByRole("button").all()) {
    await expect(button).toBeDisabled();
    await button.evaluate((element: HTMLButtonElement) => {
      element.focus();
      element.click();
    });
    await expect(button).not.toBeFocused();
  }
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Highlight", exact: true }),
  ).toHaveAttribute("aria-pressed", "false");
  await expect(
    page.getByRole("button", { name: "Notifications", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await switches.first().uncheck();
  await page.getByRole("button", { name: "Highlight", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Highlight", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});
