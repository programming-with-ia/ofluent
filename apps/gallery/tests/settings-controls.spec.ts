import { expect, test } from "@playwright/test";

test("settings cards support controls, actions, navigation, and disabled content", async ({
  page,
}) => {
  await page.goto("/demo/settingsControls");
  await page
    .getByRole("switch", { name: "Notifications", exact: true })
    .click();
  await expect(
    page.getByRole("switch", { name: "Notifications", exact: true }),
  ).not.toBeChecked();
  await page.getByRole("combobox", { name: "Language", exact: true }).click();
  await page.getByRole("option", { name: "Deutsch", exact: true }).click();
  await expect(
    page.getByRole("combobox", { name: "Language", exact: true }),
  ).toContainText("Deutsch");
  await page.getByRole("button", { name: "Back up now" }).click();
  await expect(page.getByRole("status")).toHaveText("Preferences backed up.");
  await page
    .getByRole("button", { name: "Restore defaults", exact: true })
    .focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("No backup created.");
  const disabled = page.locator('[data-slot="settings-card"][data-disabled]');
  await expect(disabled).toHaveAttribute("inert", "");
  expect(
    await disabled.locator('[role="switch"]').evaluate((node) => {
      (node as HTMLElement).focus();
      return document.activeElement === node;
    }),
  ).toBe(false);
  await page.getByRole("link", { name: "About OFluent", exact: true }).click();
  await expect(page).toHaveURL(/\/demo\/introduction$/);
});

test("expansion uses the keyboard and header controls stay independent", async ({
  page,
}) => {
  await page.goto("/demo/settingsControls");
  const toggle = page.getByRole("button", { name: "Sound", exact: true });
  const headerSwitch = page.getByRole("switch", {
    name: "Enable sound",
    exact: true,
  });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await headerSwitch.click();
  await expect(headerSwitch).toHaveAttribute("aria-checked", "false");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await headerSwitch.focus();
  await page.keyboard.press("Space");
  await expect(headerSwitch).toHaveAttribute("aria-checked", "true");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.focus();
  await page.keyboard.press("Enter");
  const childSwitch = page.getByRole("switch", {
    name: "Notification sounds",
    exact: true,
  });
  await expect(childSwitch).toBeVisible();
  await childSwitch.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await toggle.focus();
  await page.keyboard.press("Space");
  await expect(childSwitch).not.toBeVisible();
  await page.keyboard.press("Tab");
  await expect(headerSwitch).toBeFocused();
  await expect(
    page.getByRole("button", { name: "Unavailable options", exact: true }),
  ).toBeDisabled();
});

test("settings panels slide their content when opening and closing", async ({
  page,
}) => {
  await page.goto("/demo/settingsControls");
  const toggle = page.getByRole("button", { name: "Sound", exact: true });
  for (const expanded of [true, false]) {
    const transition = toggle.evaluate(
      (node) =>
        new Promise<number>((resolve, reject) => {
          const item = node.closest('[data-slot="settings-expander"]');
          if (!item) {
            reject(new Error("Settings expander was not found"));
            return;
          }
          const timeout = setTimeout(() => {
            item.removeEventListener("transitionrun", onRun, true);
            reject(new Error("Panel content transition did not finish"));
          }, 3000);
          const onRun = (event: Event) => {
            const transition = event as TransitionEvent;
            if (
              transition.propertyName === "transform" &&
              (event.target as Element).classList.contains(
                "fluent-accordion-content",
              )
            ) {
              const animation = (event.target as Element)
                .getAnimations()
                .find(
                  (animation) =>
                    animation instanceof CSSTransition &&
                    animation.transitionProperty === "transform",
                );
              if (!animation) return;
              item.removeEventListener("transitionrun", onRun, true);
              animation.finished.then(() => {
                clearTimeout(timeout);
                resolve(Number(animation.effect?.getTiming().duration));
              }, reject);
            }
          };
          item.addEventListener("transitionrun", onRun, true);
        }),
    );
    await toggle.click();
    const elapsed = await transition;
    expect(elapsed).toBeGreaterThan(0);
    await expect(toggle).toHaveAttribute("aria-expanded", String(expanded));
  }
});

test("settings fit narrow light, dark, RTL, and forced-color layouts", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo/settingsControls");
  await page.getByRole("button", { name: "Sound", exact: true }).click();
  for (const dark of [false, true]) {
    for (const direction of ["ltr", "rtl"]) {
      await page.evaluate(
        ({ dark, direction }) => {
          document.documentElement.classList.toggle("dark", dark);
          document.documentElement.dir = direction;
        },
        { dark, direction },
      );
      for (const card of await page
        .locator(
          '[data-slot="settings-card"], [data-slot="settings-expander"], [data-slot="settings-panel-row"]',
        )
        .all()) {
        expect(
          await card.evaluate((node) => node.scrollWidth <= node.clientWidth),
        ).toBe(true);
      }
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
  }
  await page.emulateMedia({ forcedColors: "active" });
  await expect(
    page.locator('[data-slot="settings-expander"]').first(),
  ).toHaveCSS("border-top-style", "solid");
  await page.getByRole("switch", { name: "Enable sound", exact: true }).click();
  await expect(
    page.getByRole("switch", { name: "Enable sound", exact: true }),
  ).toHaveAttribute("aria-checked", "false");
});
