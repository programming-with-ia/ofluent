import { expect, test } from "@playwright/test";

test("clearable input clears its text and restores focus", async ({ page }) => {
  await page.goto("/demo/textBox");
  const input = page.getByRole("textbox", { name: "Clearable name" });
  const wrapper = page.locator("[data-input-wrapper]").filter({ has: input });
  const clear = wrapper.getByRole("button", {
    name: "Clear text",
    includeHidden: true,
  });
  await expect(clear).toBeHidden();
  await input.fill("Ada");
  await expect(clear).toBeVisible();
  await clear.click();
  await expect(input).toHaveValue("");
  await expect(input).toBeFocused();
  await expect(clear).toBeHidden();
  await input.pressSequentially("Grace");
  await input.blur();
  await expect(input).toHaveValue("Grace");
});

test("dialog footers can stretch actions or keep their natural widths", async ({
  page,
}) => {
  await page.goto("/demo/dialog");
  const triggers = page.getByRole("button", {
    name: "Edit Profile",
    exact: true,
  });
  await triggers.first().click();
  let footer = page.locator('[data-slot="dialog-footer"]');
  await expect(footer.getByRole("button").first()).toHaveCSS("flex-grow", "1");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await triggers.nth(1).click();
  footer = page.locator('[data-slot="dialog-footer"]');
  await expect(footer.getByRole("button").first()).toHaveCSS("flex-grow", "0");
  await expect(page.locator('[data-slot="dialog-overlay"]')).toBeVisible();
});

test("custom card header positions its View action and pill buttons use the accent default", async ({
  page,
}) => {
  await page.goto("/demo/cards");
  const action = page
    .getByRole("link", { name: "View", exact: true })
    .locator("..");
  await expect(
    action.getByRole("link", { name: "View", exact: true }),
  ).toHaveAttribute("href", "/demo/button");
  await expect(action).toHaveCSS("grid-column-start", "2");
  await expect(action).toHaveCSS("grid-row-start", "1");
  await expect(page.locator('[data-slot="card-header"]')).toHaveCSS(
    "display",
    "grid",
  );
  await page.goto("/demo/button");
  const pill = page.getByRole("button", { name: "Pill button", exact: true });
  await expect(pill).toHaveCSS("border-top-style", "none");
  const colors = await pill.evaluate((element) => {
    const reference = document.createElement("span");
    reference.style.backgroundColor = "var(--primary)";
    element.append(reference);
    const result = [
      getComputedStyle(element).backgroundColor,
      getComputedStyle(reference).backgroundColor,
    ];
    reference.remove();
    return result;
  });
  expect(colors[0]).toBe(colors[1]);
});
