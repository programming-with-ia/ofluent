import { expect, test } from "@playwright/test";

test("tooltip opens on keyboard focus, describes its trigger, and dismisses with Escape", async ({
  page,
}) => {
  await page.goto("/demo/toolTip");
  const trigger = page.getByRole("button", {
    name: "Save document",
    exact: true,
  });
  await page.getByRole("button", { name: "Right", exact: true }).click();
  await page.keyboard.press("Tab");
  await expect(trigger).toBeFocused();
  const tooltip = page.getByRole("tooltip");
  await expect(tooltip).toHaveText("Save your document (Ctrl+S)");
  await expect(trigger).toHaveAccessibleDescription(
    "Save your document (Ctrl+S)",
  );
  await expect(tooltip).toHaveCSS("border-radius", "4px");
  await expect(tooltip).toHaveCSS("font-size", "12px");
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("tooltips support each placement, pointer dismissal, and disabled previews", async ({
  page,
}) => {
  await page.goto("/demo/toolTip");
  for (const side of ["top", "bottom", "left", "right"]) {
    await page
      .getByRole("button", {
        name: side[0].toUpperCase() + side.slice(1),
        exact: true,
      })
      .hover();
    const tooltip = page.getByRole("tooltip");
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveAttribute("data-side", side);
    await page.getByRole("heading", { name: "ToolTip", exact: true }).hover();
    await expect(tooltip).toBeHidden();
  }
  await page.getByRole("switch").check();
  await expect(
    page.getByRole("button", { name: "Top", exact: true }),
  ).toBeDisabled();
  await expect(page.getByRole("tooltip")).toHaveCount(0);
});
