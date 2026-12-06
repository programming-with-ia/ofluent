import { expect, test } from "@playwright/test";

test("gallery frame and search persist across component navigation and history", async ({
  page,
}) => {
  await page.goto("/demo/button");
  const navigation = page.getByRole("navigation", {
    name: "Gallery navigation",
  });
  const search = page.getByRole("textbox", { name: "Search components" });
  await search.fill("button");
  const originalSidebar = await page.getByRole("complementary").elementHandle();
  const originalTitleBar = await page
    .getByRole("button", { name: "Toggle light and dark theme" })
    .elementHandle();

  await navigation
    .getByRole("link", { name: "ToggleButton", exact: true })
    .click();
  await expect(page).toHaveURL(/\/demo\/toggleButton$/);
  await expect(
    page
      .getByRole("main")
      .getByRole("heading", { name: "ToggleButton", exact: true }),
  ).toBeVisible();
  await expect(search).toHaveValue("button");
  await expect(
    navigation.getByRole("link", { name: "ToggleButton", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  expect(await originalSidebar?.evaluate((node) => node.isConnected)).toBe(
    true,
  );
  expect(await originalTitleBar?.evaluate((node) => node.isConnected)).toBe(
    true,
  );

  await page.goBack();
  await expect(page).toHaveURL(/\/demo\/button$/);
  await expect(
    navigation.getByRole("link", { name: "Button", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(search).toHaveValue("button");
  expect(await originalSidebar?.evaluate((node) => node.isConnected)).toBe(
    true,
  );

  await search.fill("");
  await navigation.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page).toHaveURL(/\/demo$/);
  await expect(
    navigation.getByRole("link", { name: "Home", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  expect(await originalSidebar?.evaluate((node) => node.isConnected)).toBe(
    true,
  );
});
