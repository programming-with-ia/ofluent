import { expect, test } from "@playwright/test";

test("InfoBadge navigation, types, numeric values, and visibility", async ({
  page,
}) => {
  await page.goto("/demo/infoBar");
  await page
    .getByRole("button", { name: "Status & info", exact: true })
    .click();
  await page
    .getByRole("region", { name: "Status & info", exact: true })
    .getByRole("link", { name: "InfoBadge", exact: true })
    .click();
  await expect(page).toHaveURL(/\/demo\/infoBadge$/);
  const example = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: "Dot, icon, and numeric badges.",
        exact: true,
      }),
    })
    .last();
  const badge = example.locator('[data-slot="info-badge"]');
  await expect(badge).toHaveAccessibleName("7 unread messages");
  const input = example.getByRole("textbox", { name: "Badge value" });
  await input.fill("0");
  await input.press("Tab");
  await expect(badge).toHaveText("0");
  await input.fill("1234");
  await input.press("Tab");
  await expect(badge).toHaveText("1234");
  expect(
    await badge.evaluate((node) => node.scrollWidth <= node.clientWidth),
  ).toBe(true);
  for (const type of ["Icon", "Dot", "Number"]) {
    await example.getByRole("combobox", { name: "Badge type" }).click();
    await page.getByRole("option", { name: type, exact: true }).click();
    await expect(badge).toHaveAttribute("data-variant", type.toLowerCase());
    await expect(badge).toHaveCSS("height", type === "Dot" ? "4px" : "16px");
  }
  await example.getByRole("switch", { name: "Is Visible" }).click();
  await expect(badge).toHaveCount(0);
  await example.getByRole("switch", { name: "Is Visible" }).click();
  await expect(badge).toHaveText("1234");
});

test("Inbox badges clear and return; presets fit narrow screens and forced colors", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo/infoBadge");
  const example = page
    .locator("section")
    .filter({
      has: page.getByRole("heading", {
        name: "A badge on an inbox button.",
        exact: true,
      }),
    })
    .last();
  const inbox = example.getByRole("button", { name: /^Inbox,/ });
  await expect(inbox).toHaveAccessibleName(
    "Inbox, 3 unread messages. Mark all as read",
  );
  await inbox.focus();
  await page.keyboard.press("Enter");
  await expect(inbox.locator('[data-slot="info-badge"]')).toHaveCount(0);
  await example.getByRole("button", { name: "Receive message" }).click();
  await expect(inbox.locator('[data-slot="info-badge"]')).toHaveText("1");
  await expect(inbox).toHaveAccessibleName(
    "Inbox, 1 unread messages. Mark all as read",
  );
  await expect(inbox.locator('[data-slot="info-badge"]')).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  for (const dark of [false, true]) {
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      dark,
    );
    for (const badge of await page.locator('[data-slot="info-badge"]').all()) {
      expect(
        await badge.evaluate((node) => node.scrollWidth <= node.clientWidth),
      ).toBe(true);
    }
  }
  await page.emulateMedia({ forcedColors: "active" });
  const namedBadge = page.getByRole("img", { name: "Success", exact: true });
  await expect(namedBadge).toBeVisible();
  await expect(namedBadge).toHaveCSS("forced-color-adjust", "auto");
});
