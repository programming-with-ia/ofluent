import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/demo/breadcrumbBar");
});

test("BreadcrumbBar is enabled under Navigation in the sidebar", async ({
  page,
}) => {
  await page.goto("/demo");
  const sidebar = page.getByRole("navigation", { name: "Gallery navigation" });
  await sidebar
    .getByRole("button", { name: "Navigation", exact: true })
    .click();
  const link = sidebar.getByRole("link", {
    name: "BreadcrumbBar",
    exact: true,
  });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAttribute("href", "/demo/breadcrumbBar");
  await link.click();
  await expect(page).toHaveURL(/\/demo\/breadcrumbBar$/);
  await expect(link).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("heading", { name: "BreadcrumbBar", exact: true }),
  ).toBeVisible();
});

test("links, current-page semantics, and responsive overflow", async ({
  page,
}) => {
  const links = page.getByRole("navigation", {
    name: "Component documentation",
  });
  await expect(
    links.getByRole("link", { name: "Home", exact: true }),
  ).toHaveAttribute("href", "/demo");
  await expect(
    links.getByRole("link", { name: "Components", exact: true }),
  ).toHaveAttribute("href", "/demo/all");
  await expect(links.locator('[aria-current="page"]')).toHaveText(
    "BreadcrumbBar",
  );
  await expect(
    links.getByRole("link", { name: "BreadcrumbBar", exact: true }),
  ).toHaveCount(0);

  const folders = page.getByRole("navigation", { name: "Folder path" });
  const overflow = folders.getByRole("button", {
    name: "Show previous locations",
  });
  await expect(overflow).toBeVisible();
  const slider = page.getByRole("slider", { name: "Breadcrumb width" });
  await slider.focus();
  await slider.press("End");
  await expect(overflow).toHaveCount(0);
  await expect(
    folders.getByRole("button", { name: "Home", exact: true }),
  ).toBeVisible();
  await slider.press("Home");
  await expect(overflow).toBeVisible();
  await expect(folders.locator('[aria-current="page"]')).toHaveText("Icons");
  expect(await folders.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await overflow.click();
  await expect(
    page.getByRole("menuitem", { name: "Home", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("menuitem", { name: "Design resources", exact: true }),
  ).toBeVisible();
  await page.getByRole("menuitem", { name: "Projects", exact: true }).click();
  await expect(folders.locator('[aria-current="page"]')).toHaveText("Projects");
  await expect(page.getByRole("status")).toHaveText("Current folder: Projects");
  await page.getByRole("button", { name: "Reset path" }).click();
  await expect(folders.locator('[aria-current="page"]')).toHaveText("Icons");
});

test("overflow keyboard navigation, Escape focus restoration, and RTL", async ({
  page,
}) => {
  const folders = page.getByRole("navigation", { name: "Folder path" });
  const overflow = folders.getByRole("button", {
    name: "Show previous locations",
  });
  await overflow.focus();
  await overflow.press("ArrowDown");
  const home = page.getByRole("menuitem", { name: "Home", exact: true });
  await expect(home).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(overflow).toBeFocused();
  await expect(page.getByRole("menu")).toHaveCount(0);
  await overflow.press("ArrowDown");
  await expect(home).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("menuitem", { name: "Documents", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(folders.locator('[aria-current="page"]')).toHaveText(
    "Documents",
  );
  await page.getByRole("button", { name: "Reset path" }).click();
  await page.getByRole("switch", { name: "Right-to-left" }).click();
  await expect(folders).toHaveAttribute("dir", "rtl");
  await overflow.click();
  await page.getByRole("menuitem", { name: "Home", exact: true }).click();
  await expect(folders.locator('[aria-current="page"]')).toContainText("Home");
  await expect(overflow).toHaveCount(0);
});

test("narrow layouts, link overflow, themes, and forced colors", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const links = page.getByRole("navigation", {
    name: "Component documentation",
  });
  // Constrain a linked path to check real anchors inside the overflow menu.
  await links.evaluate((el) => {
    el.style.width = "160px";
  });
  await links.getByRole("button", { name: "Show previous locations" }).click();
  await expect(
    page.getByRole("menuitem", { name: "Home", exact: true }),
  ).toHaveAttribute("href", "/demo");
  await page.keyboard.press("Escape");
  for (const dark of [false, true]) {
    await page.evaluate(
      (dark) => document.documentElement.classList.toggle("dark", dark),
      dark,
    );
    for (const bar of await page
      .locator('[data-slot="breadcrumb-bar"]')
      .all()) {
      expect(await bar.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
        true,
      );
    }
  }
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "reduce" });
  const overflow = links.getByRole("button", {
    name: "Show previous locations",
  });
  await overflow.focus();
  await expect(overflow).toHaveCSS("outline-style", "solid");
  await overflow.press("Enter");
  await expect(
    page.getByRole("menuitem", { name: "Home", exact: true }),
  ).toBeVisible();
});
