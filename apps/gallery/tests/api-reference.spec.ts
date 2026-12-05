import { expect, test } from "@playwright/test";
import { apiReferences } from "../src/components/gallery/api";
import type { ApiReference } from "../src/components/gallery/api/types";
import { catalog } from "../src/components/gallery/catalog";

test("every gallery component has an API reference", () => {
  expect(Object.keys(apiReferences).sort()).toEqual(
    catalog.map((component) => component.id).sort(),
  );
});

for (const [id, reference] of Object.entries(apiReferences)) {
  test(`${id} renders its component tables and upstream references`, async ({
    page,
  }) => {
    await page.goto(`/demo/${id}`);
    const api = page.getByRole("region", {
      name: "API reference",
      exact: true,
    });
    await expect(api).toBeAttached();
    for (const component of (reference as ApiReference).components) {
      const section = api.getByRole("region", {
        name: `${component.componentName} API`,
        exact: true,
      });
      await expect(
        section.getByRole("heading", {
          name: component.componentName,
          exact: true,
        }),
      ).toBeAttached();
      if (component.props.length) {
        await expect(section.getByRole("table")).toHaveAccessibleName(
          `${component.componentName} props`,
        );
        await expect(section.locator("tbody tr")).toHaveCount(
          component.props.length,
        );
      }
      const url =
        component.baseUiUrl === null
          ? undefined
          : (component.baseUiUrl ?? (reference as ApiReference).baseUiUrl);
      const link = section.getByRole("link", { name: "Base UI documentation" });
      if (url) await expect(link).toHaveAttribute("href", url);
      else await expect(link).toHaveCount(0);
    }
  });
}

test("prop descriptions open on hover and keyboard focus and dismiss with Escape", async ({
  page,
}) => {
  await page.goto("/demo/button");
  const api = page.getByRole("region", { name: "Button API", exact: true });
  const info = api.getByRole("button", {
    name: "About Button.variant",
    exact: true,
  });
  await info.hover();
  const description = page.getByRole("dialog", {
    name: "variant",
    exact: true,
  });
  await expect(description).toContainText(
    "Default and primary both use the accent color.",
  );
  await page.keyboard.press("Escape");
  await expect(description).not.toBeVisible();

  await page.mouse.move(0, 0);
  await info.focus();
  await expect(description).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(description).not.toBeVisible();

  const disabled = api.getByRole("row").filter({
    has: page.getByRole("rowheader", {
      name: /^disabled About Button.disabled$/,
    }),
  });
  await expect(disabled.getByRole("cell").nth(1)).toHaveText("false");
  const render = api.getByRole("row").filter({
    has: page.getByRole("rowheader", { name: /^render About Button.render$/ }),
  });
  await expect(render.getByRole("cell").nth(1)).toHaveText("—");
});

test("touch descriptions, required props, and narrow tables stay usable", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  await page.goto("http://localhost:3100/demo/calendarView");
  const api = page.getByRole("region", {
    name: "CalendarView API",
    exact: true,
  });
  await api
    .getByRole("button", {
      name: "About CalendarView.selectionMode",
      exact: true,
    })
    .tap();
  await expect(
    page.getByRole("dialog", { name: "selectionMode", exact: true }),
  ).toContainText("how many");
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("dialog", { name: "selectionMode", exact: true }),
  ).not.toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.goto("http://localhost:3100/demo/slider");
  const sliderApi = page.getByRole("region", {
    name: "Slider API",
    exact: true,
  });
  await expect(
    sliderApi.getByRole("rowheader", {
      name: "label About Slider.label Required",
      exact: true,
    }),
  ).toBeAttached();
  await context.close();
});
