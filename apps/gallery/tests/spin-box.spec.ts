import { expect, test } from "@playwright/test";

test("disabled SpinBoxes cannot receive input focus", async ({ page }) => {
  await page.goto("/demo/spinBox");
  await page.getByRole("switch", { name: "Disable control" }).click();
  for (const name of ["inline quantity", "compact price", "stacked quantity"]) {
    const input = page.getByRole("textbox", { name, exact: true });
    await expect(input).toBeDisabled();
    await input.evaluate((element) => (element as HTMLInputElement).focus());
    await expect(input).not.toBeFocused();
    await expect(input.locator("xpath=ancestor::*[@inert]")).toHaveCount(1);
    const bounds = await input.boundingBox();
    if (!bounds) throw new Error("Missing SpinBox input bounds");
    await page.mouse.click(bounds.x + 12, bounds.y + bounds.height / 2);
    await expect(input).not.toBeFocused();
  }
  await page.getByRole("switch", { name: "Disable control" }).focus();
  for (let index = 0; index < 8; index++) {
    await page.keyboard.press("Tab");
    await expect(page.locator("[inert] :focus")).toHaveCount(0);
  }
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("switch", { name: "Disable control" }).click();
  const input = page.getByRole("textbox", {
    name: "inline quantity",
    exact: true,
  });
  await input.click();
  await expect(input).toBeFocused();
});

test("stacked SpinBox supports keyboard stepping, limits and hold repeat without a flyout", async ({
  page,
}) => {
  await page.goto("/demo/spinBox");
  const quantity = page.getByRole("textbox", {
    name: "stacked quantity",
    exact: true,
  });
  await expect(quantity).toHaveValue("10");
  await quantity.fill("99");
  await quantity.press("ArrowUp");
  await expect(quantity).toHaveValue("100");
  await quantity.press("ArrowUp");
  await expect(quantity).toHaveValue("100");
  await quantity.fill("10");
  await quantity.press("Tab");
  const increase = quantity
    .locator("..")
    .locator("..")
    .locator("..")
    .getByRole("button", { name: "Increase", exact: true });
  await increase.hover();
  await page.mouse.down();
  await expect
    .poll(async () => Number(await quantity.inputValue()))
    .toBeGreaterThan(11);
  await page.mouse.up();
  const released = await quantity.inputValue();
  await page.waitForTimeout(250);
  await expect(quantity).toHaveValue(released);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  const down = increase
    .locator("..")
    .getByRole("button", { name: "Decrease", exact: true });
  const upBox = await increase.boundingBox();
  const downBox = await down.boundingBox();
  expect(upBox).not.toBeNull();
  expect(downBox).not.toBeNull();
  expect(downBox?.x).toBe(upBox?.x);
  expect(downBox?.y).toBeGreaterThan(upBox?.y ?? 0);
  await down.click();
  await expect(quantity).toHaveValue(String(Number(released) - 1));
});

test("compact SpinBox opens its flyout and steps decimals", async ({
  page,
}) => {
  await page.goto("/demo/spinBox");
  await page
    .getByRole("button", { name: "Adjust compact price", exact: true })
    .click();
  const flyout = page.getByRole("dialog", {
    name: "Adjust compact price",
    exact: true,
  });
  await expect(flyout).toBeVisible();
  await expect
    .poll(() =>
      flyout.evaluate((element) => {
        const style = getComputedStyle(element);
        const background = getComputedStyle(element, "::before");
        const buttonGroup = element.querySelector("div");
        if (!buttonGroup) throw new Error("Missing SpinBox buttons");
        const buttons = getComputedStyle(buttonGroup);
        return {
          transform: style.transform,
          backgroundAnimation: background.animationName,
          backgroundDuration: background.animationDuration,
          buttonAnimation: buttons.animationName,
          buttonDuration: buttons.animationDuration,
          buttonTransform: buttons.transform,
        };
      }),
    )
    .toEqual({
      transform: "none",
      backgroundAnimation: "spin-box-background-enter",
      backgroundDuration: "0.07s",
      buttonAnimation: "spin-box-buttons-enter",
      buttonDuration: "0.187s",
      buttonTransform: "none",
    });
  const trigger = page.getByRole("button", {
    name: "Adjust compact price",
    exact: true,
  });
  await expect
    .poll(async () => {
      const anchor = await trigger.boundingBox();
      const popup = await flyout.boundingBox();
      if (!anchor || !popup) return Number.POSITIVE_INFINITY;
      return Math.max(
        Math.abs(popup.x + popup.width / 2 - anchor.x - anchor.width / 2),
        Math.abs(popup.y + popup.height / 2 - anchor.y - anchor.height / 2),
      );
    })
    .toBeLessThan(2);
  await flyout.getByRole("button", { name: "Increase", exact: true }).click();
  await expect(
    page.getByRole("textbox", { name: "compact price", exact: true }),
  ).toHaveValue("12.75");
  await page.keyboard.press("Escape");
  await expect(flyout).toBeHidden();
  await page.getByRole("button", { name: "Text", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "SpinBox", exact: true }).first(),
  ).toHaveAttribute("href", "/demo/spinBox");
});
