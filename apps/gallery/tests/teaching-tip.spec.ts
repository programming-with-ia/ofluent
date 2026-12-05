import { expect, test } from "@playwright/test";

test("TeachingTip navigation, keyboard opening, explicit dismissal, and disabled trigger", async ({
  page,
}) => {
  await page.goto("/demo/infoBar");
  await page
    .getByRole("button", { name: "Dialogs & flyouts", exact: true })
    .click();
  await page
    .getByRole("region", { name: "Dialogs & flyouts", exact: true })
    .getByRole("link", { name: "TeachingTip", exact: true })
    .click();
  await expect(page).toHaveURL(/\/demo\/teachingTip$/);
  const trigger = page.getByRole("button", {
    name: "Show TeachingTip",
    exact: true,
  });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const tip = page.getByRole("dialog", {
    name: "This is the title",
    exact: true,
  });
  await expect(tip).toBeVisible();
  await expect(tip).toHaveAccessibleDescription("And this is the subtitle");
  await expect(
    tip.getByRole("button", { name: "Close teaching tip" }),
  ).toBeFocused();
  await tip.getByRole("button", { name: "Close teaching tip" }).hover();
  await expect(
    page.getByRole("tooltip", { name: "Close", exact: true }),
  ).toBeVisible();
  await page.getByRole("heading", { name: "TeachingTip", exact: true }).click();
  await expect(tip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tip).toHaveCount(0);
  await trigger.click();
  await tip.getByRole("button", { name: "Close teaching tip" }).click();
  await expect(tip).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await page
    .getByRole("switch", { name: "Disable control", exact: true })
    .click();
  await expect(trigger).toBeDisabled();
});

test("TeachingTip light dismissal, footer actions, and controlled hero content", async ({
  page,
}) => {
  await page.goto("/demo/teachingTip");
  const trigger = page.getByRole("button", {
    name: "Show tip with actions",
    exact: true,
  });
  const tip = page.getByRole("dialog", {
    name: "Discover a new feature",
    exact: true,
  });
  await trigger.click();
  await expect(tip).toBeVisible();
  await page.getByRole("heading", { name: "TeachingTip", exact: true }).click();
  await expect(tip).toHaveCount(0);
  await page.getByRole("switch", { name: "Is Light Dismiss Enabled" }).click();
  await trigger.click();
  await page.getByRole("heading", { name: "TeachingTip", exact: true }).click();
  await expect(tip).toBeVisible();
  await tip.getByRole("button", { name: "Maybe later" }).click();
  await expect(tip).toHaveCount(0);
  await trigger.click();
  await tip.getByRole("button", { name: "Try it", exact: true }).click();
  await expect(tip).toHaveCount(0);
  await expect(page.getByRole("status")).toHaveText("Feature tried.");
  const heroTrigger = page.getByRole("button", {
    name: "Show tip with hero content",
  });
  await heroTrigger.click();
  const heroTip = page.getByRole("dialog", { name: "Make it your own" });
  await expect(
    heroTip.locator('[data-slot="teaching-tip-hero"]'),
  ).toBeVisible();
  await expect(heroTip).toContainText("Choose an accent color");
  await heroTip.getByRole("button", { name: "Got it" }).click();
  await expect(heroTip).toHaveCount(0);
  await expect(heroTrigger).toBeFocused();
});

test("TeachingTip placement, optional pointer, and narrow themes", async ({
  page,
}) => {
  await page.goto("/demo/teachingTip");
  const trigger = page.getByRole("button", {
    name: "Show tip with actions",
    exact: true,
  });
  const tip = page.getByRole("dialog", {
    name: "Discover a new feature",
    exact: true,
  });
  for (const side of ["Top", "Bottom", "Left", "Right"]) {
    await page.getByRole("combobox", { name: "Preferred placement" }).click();
    await page.getByRole("option", { name: side, exact: true }).click();
    await trigger.click();
    await expect(tip).toBeVisible();
    const actualSide = await tip.getAttribute("data-side");
    expect(["top", "bottom", "left", "right"]).toContain(actualSide);
    await expect(
      tip.locator('[data-slot="teaching-tip-pointer"]'),
    ).toHaveAttribute("data-side", actualSide ?? "");
    await page.keyboard.press("Escape");
    await expect(tip).toHaveCount(0);
  }
  await page.getByRole("switch", { name: "Show Pointer" }).click();
  await trigger.click();
  await expect(tip.locator('[data-slot="teaching-tip-pointer"]')).toHaveCount(
    0,
  );
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  for (const dark of [false, true]) {
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      dark,
    );
    await trigger.click();
    await expect(tip).toBeVisible();
    await expect
      .poll(async () => {
        const bounds = await tip.boundingBox();
        return (
          bounds !== null &&
          bounds.x >= 0 &&
          bounds.x + bounds.width <= 390 &&
          bounds.y >= 0 &&
          bounds.y + bounds.height <= 844
        );
      })
      .toBe(true);
    expect(
      await tip.evaluate((node) => node.scrollWidth <= node.clientWidth),
    ).toBe(true);
    await page.keyboard.press("Escape");
  }
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  await trigger.click();
  await expect(tip).toBeVisible();
  await expect(tip).toHaveCSS("border-top-style", "solid");
  expect(
    await tip.evaluate((node) =>
      Number.parseFloat(getComputedStyle(node).transitionDuration),
    ),
  ).toBeLessThanOrEqual(0.001);
});
