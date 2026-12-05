import { expect, test } from "@playwright/test";

test("SplitButton keeps its default action separate from its keyboard menu", async ({
  page,
}) => {
  await page.goto("/demo/splitButton");
  const split = page.locator('[data-slot="split-button"]').first();
  await split.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Saved");
  await expect(page.getByRole("menu")).toHaveCount(0);

  const trigger = split.getByRole("button", { name: "More save actions" });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menu")).toBeVisible();
  await expect(page.getByRole("menu")).not.toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(page.getByRole("status")).toHaveText("Saved");
  await expect(page.getByRole("menuitem", { name: "Print" })).toHaveAttribute(
    "aria-disabled",
    "true",
  );
  await page.getByRole("menuitem", { name: "Export", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Exported");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.press("ArrowDown");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test("standard, primary and icon SplitButtons disable both halves", async ({
  page,
}) => {
  await page.goto("/demo/splitButton");
  const buttons = page.locator('[data-slot="split-button"] button');
  await expect(buttons).toHaveCount(6);
  await page.getByRole("switch", { name: "Disable control" }).click();
  for (const button of await buttons.all()) {
    await expect(button).toBeDisabled();
    await button.evaluate((element) => (element as HTMLButtonElement).focus());
    await expect(button).not.toBeFocused();
  }
  await page.getByRole("switch", { name: "Disable control" }).click();
  await page
    .getByRole("button", { name: "Save document", exact: true })
    .click();
  await expect(page.getByRole("status")).toHaveText("Saved");
  await page
    .getByRole("button", { name: "More primary save actions", exact: true })
    .click();
  await expect(page.getByRole("menu")).toBeVisible();
});
