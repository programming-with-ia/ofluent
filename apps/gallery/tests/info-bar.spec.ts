import { expect, test } from "@playwright/test";

test("InfoBar navigation, severity announcements, and keyboard dismissal", async ({
  page,
}) => {
  await page.goto("/demo/progressRing");
  await page
    .getByRole("button", { name: "Status & info", exact: true })
    .click();
  await page
    .getByRole("region", { name: "Status & info", exact: true })
    .getByRole("link", { name: "InfoBar", exact: true })
    .click();
  await expect(page).toHaveURL(/\/demo\/infoBar$/);
  const example = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: "A closable InfoBar with severity options.",
        exact: true,
      }),
    })
    .last();
  const bar = example.locator('[data-slot="info-bar"]');
  await expect(bar).toHaveAttribute("role", "status");
  for (const severity of ["Success", "Warning", "Error", "Informational"]) {
    await example
      .getByRole("combobox", { name: "Severity", exact: true })
      .click();
    await page.getByRole("option", { name: severity, exact: true }).click();
    await expect(bar).toHaveAttribute("data-severity", severity.toLowerCase());
    await expect(bar).toHaveAttribute(
      "role",
      ["Warning", "Error"].includes(severity) ? "alert" : "status",
    );
  }
  await bar.getByRole("button", { name: "Close notification" }).focus();
  await page.keyboard.press("Enter");
  await expect(bar).toHaveCount(0);
  await expect(
    example.getByRole("switch", { name: "Is Open", exact: true }),
  ).not.toBeChecked();
  await example.getByRole("switch", { name: "Is Open", exact: true }).click();
  await expect(bar).toBeVisible();
});

test("InfoBar message actions work and display options are independent", async ({
  page,
}) => {
  await page.goto("/demo/infoBar");
  const actions = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: "Message length and actions.",
        exact: true,
      }),
    })
    .last();
  await actions.getByRole("combobox", { name: "Message Length" }).click();
  await page.getByRole("option", { name: "Short", exact: true }).click();
  await expect(actions.locator('[data-slot="info-bar"]')).toContainText(
    "A short essential app message.",
  );
  await actions.getByRole("combobox", { name: "Action Button" }).click();
  await page.getByRole("option", { name: "Button", exact: true }).click();
  await actions.getByRole("button", { name: "Action", exact: true }).click();
  await expect(
    actions.getByRole("status").filter({ hasText: "Action acknowledged." }),
  ).toBeVisible();
  await actions.getByRole("combobox", { name: "Action Button" }).click();
  await page.getByRole("option", { name: "Hyperlink", exact: true }).click();
  await expect(
    actions.getByRole("link", { name: "Informational link" }),
  ).toHaveAttribute(
    "href",
    "https://learn.microsoft.com/windows/apps/design/controls/infobar",
  );
  const display = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: "Icon and close button visibility.",
        exact: true,
      }),
    })
    .last();
  await display.getByRole("switch", { name: "Is Icon Visible" }).click();
  await expect(display.locator('[data-slot="info-bar-icon"]')).toHaveCount(0);
  await display.getByRole("switch", { name: "Is Closable" }).click();
  await expect(
    display.getByRole("button", { name: "Close notification" }),
  ).toHaveCount(0);
  await expect(
    actions.getByRole("button", { name: "Close notification" }),
  ).toBeVisible();
  await display.getByRole("switch", { name: "Is Icon Visible" }).click();
  await display.getByRole("switch", { name: "Is Closable" }).click();
  await expect(display.locator('[data-slot="info-bar-icon"]')).toBeVisible();
  await expect(
    display.getByRole("button", { name: "Close notification" }),
  ).toBeVisible();
});

test("InfoBars fit narrow screens in light, dark, and forced colors", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo/infoBar");
  const bars = page.locator('[data-slot="info-bar"]');
  await expect(bars).toHaveCount(3);
  for (const dark of [false, true]) {
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      dark,
    );
    for (const bar of await bars.all()) {
      const fits = await bar.evaluate(
        (node) => node.scrollWidth <= node.clientWidth,
      );
      expect(fits).toBe(true);
    }
  }
  await page.emulateMedia({ forcedColors: "active" });
  for (const bar of await bars.all()) {
    await expect(bar).toHaveCSS("border-top-style", "solid");
    await expect(
      bar.getByRole("button", { name: "Close notification" }),
    ).toBeVisible();
  }
});
