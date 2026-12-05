import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/demo/repeatButton");
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
});

test("pointer holds repeat after the delay, pause outside, and stop on release", async ({
  page,
}) => {
  const button = page.getByRole("button", { name: "Add one", exact: true });
  const count = page.getByRole("status", { name: "Count" });
  await button.hover();
  await page.mouse.down();
  await expect(count).toHaveText("1");
  await page.clock.runFor(399);
  await expect(count).toHaveText("1");
  await page.clock.runFor(181);
  await expect(count).toHaveText("4");
  await page
    .getByRole("heading", { name: "RepeatButton", exact: true })
    .hover();
  await page.clock.runFor(600);
  await expect(count).toHaveText("4");
  await button.hover();
  await expect(count).toHaveText("5");
  await page.mouse.up();
  await page.clock.runFor(800);
  await expect(count).toHaveText("5");
  await button.click();
  await expect(count).toHaveText("6");
});

test("Space and Enter use the repeat timing without duplicate clicks", async ({
  page,
}) => {
  const button = page.getByRole("button", { name: "Add one", exact: true });
  const count = page.getByRole("status", { name: "Count" });
  await button.focus();
  for (const [index, key] of ["Space", "Enter"].entries()) {
    await page.keyboard.down(key);
    await expect(count).toHaveText(String(index * 4 + 1));
    await page.keyboard.down(key); // OS key repeat must not start another timer.
    await page.clock.runFor(580);
    await expect(count).toHaveText(String(index * 4 + 4));
    await page.keyboard.up(key);
    await page.clock.runFor(800);
    await expect(count).toHaveText(String(index * 4 + 4));
  }
  // An assistive technology/programmatic click still activates once.
  await button.evaluate((element: HTMLButtonElement) => element.click());
  await expect(count).toHaveText("9");
});

test("focus loss, pointer cancellation, and disabling stop active repetition", async ({
  page,
}) => {
  const button = page.getByRole("button", { name: "Add one", exact: true });
  const count = page.getByRole("status", { name: "Count" });
  await button.focus();
  await page.keyboard.down("Space");
  await button.evaluate((element: HTMLButtonElement) => element.blur());
  await page.keyboard.up("Space");
  await page.clock.runFor(800);
  await expect(count).toHaveText("1");

  await button.hover();
  await page.mouse.down();
  await button.dispatchEvent("pointercancel", { pointerType: "mouse" });
  await page.clock.runFor(800);
  await page.mouse.up();
  await expect(count).toHaveText("2");

  await button.focus();
  await page.keyboard.down("Enter");
  await page.getByRole("switch").check();
  await page.keyboard.up("Enter");
  await page.clock.runFor(800);
  await expect(count).toHaveText("3");
  await expect(button).toBeDisabled();
  await button.evaluate((element: HTMLButtonElement) => element.click());
  await expect(count).toHaveText("3");
});

test("touch holds repeat once per tick and stop on cancellation", async ({
  page,
}) => {
  const button = page.getByRole("button", { name: "Add one", exact: true });
  const count = page.getByRole("status", { name: "Count" });
  await button.dispatchEvent("touchstart");
  await button.dispatchEvent("pointerdown", {
    pointerType: "touch",
    button: 0,
  });
  await page.clock.runFor(630);
  await expect(count).toHaveText("4");
  await button.dispatchEvent("pointercancel", { pointerType: "touch" });
  await button.dispatchEvent("touchend");
  await page.clock.runFor(800);
  await expect(count).toHaveText("4");
  await button.dispatchEvent("click", { detail: 1 });
  await expect(count).toHaveText("4");
});
