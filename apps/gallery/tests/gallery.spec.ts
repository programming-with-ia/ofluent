import { expect, type Page, test } from "@playwright/test";
import { catalog } from "../src/components/gallery/catalog";
import reference from "../src/components/gallery/reference-data.json";
import theme from "./reference-theme.json";

async function color(page: Page, expression: string) {
  return page.evaluate((expression) => {
    const node = document.createElement("span");
    node.style.backgroundColor = expression;
    document.body.append(node);
    const result = getComputedStyle(node).backgroundColor;
    node.remove();
    return result;
  }, expression);
}

test("loads original icon font and original home artwork", async ({
  page,
}, testInfo) => {
  await page.goto("/demo");
  expect((await page.request.get("/fonts/Segoe-UI-Icons.ttf")).ok()).toBe(true);
  expect(
    await page.evaluate(
      async () =>
        (await document.fonts.load('16px "Segoe Fluent Icons"')).length,
    ),
  ).toBe(1);
  await expect(page.locator('[data-icon="Setting"]')).toHaveCSS(
    "font-family",
    '"Segoe Fluent Icons", sans-serif',
  );
  await expect(page.locator(".tile-card")).toHaveCount(5);
  await expect(page.locator(".info-card")).toHaveCount(
    reference.collections.reduce(
      (sum, collection) => sum + collection.cardsData.length,
      0,
    ),
  );
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (node) =>
            (node as HTMLImageElement).complete &&
            (node as HTMLImageElement).naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  await page.locator("main").evaluate((node) => {
    node.scrollTop = 0;
  });
  await page.screenshot({ path: testInfo.outputPath("reference-home.png") });
});

test("light and dark theme tokens match the original stylesheet", async ({
  page,
}) => {
  await page.goto("/demo/settings");
  for (const [mode, selector] of [
    ["Light", ":root"],
    ["Dark", ".dark"],
  ] as const) {
    await page.getByRole("button", { name: mode, exact: true }).click();
    for (const property of [
      "--radius",
      "--background",
      "--foreground",
      "--card",
      "--card-foreground",
      "--popover",
      "--primary",
      "--primary-foreground",
      "--muted",
      "--accent",
      "--border",
      "--ring",
    ]) {
      const expected =
        (theme[selector] as Record<string, string>)[property] ??
        (theme[":root"] as Record<string, string>)[property];
      await expect
        .poll(() =>
          page.locator("html").evaluate(
            (node, { property, expected }) => {
              const actual = getComputedStyle(node)
                .getPropertyValue(property)
                .trim();
              if (property === "--radius") return actual === expected ? 0 : 255;
              const context = document.createElement("canvas").getContext("2d");
              if (!context) return 255;
              const rgba = (value: string) => {
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = value;
                context.fillRect(0, 0, 1, 1);
                return context.getImageData(0, 0, 1, 1).data;
              };
              const actualPixels = rgba(actual),
                expectedPixels = rgba(expected);
              return Math.max(
                ...actualPixels.map((channel, index) =>
                  Math.abs(channel - expectedPixels[index]),
                ),
              );
            },
            { property, expected },
          ),
        )
        .toBeLessThanOrEqual(1);
    }
    expect(
      await page
        .locator("html")
        .evaluate((node) => node.style.getPropertyValue("--primary")),
    ).toBe("");
  }
});

test("all routes contain their original or supplemental demos without runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const component of catalog) {
    await page.goto(`/demo/${component.id}`);
    await expect(
      page.getByRole("heading", {
        name: component.title,
        exact: true,
        level: 1,
      }),
    ).toBeVisible();
    await expect(page.locator(".demo-preview")).toHaveCount(
      component.examples.length,
    );
    expect(
      await page
        .locator(".demo-preview")
        .first()
        .evaluate((node) => node.children.length),
    ).toBeGreaterThan(0);
  }
  expect(errors).toEqual([]);
});

test("standard and primary button hover and pointer-down fills", async ({
  page,
}) => {
  await page.goto("/demo/button");
  const standard = page.getByRole("button", {
    name: "Standard button",
    exact: true,
  });
  const primary = page.getByRole("button", {
    name: "Primary button",
    exact: true,
  });
  for (const [button, normal, hover, press] of [
    [
      standard,
      "color-mix(in oklab, var(--foreground) 6%, transparent)",
      "color-mix(in oklab, var(--foreground) 8%, transparent)",
      "color-mix(in oklab, var(--foreground) 3%, transparent)",
    ],
    [
      primary,
      "var(--primary)",
      "var(--primary-hover)",
      "var(--primary-active)",
    ],
  ] as const) {
    await page.mouse.move(0, 0);
    await expect(button).toHaveCSS(
      "background-color",
      await color(page, normal),
    );
    await button.hover();
    await expect(button).toHaveCSS(
      "background-color",
      await color(page, hover),
    );
    await page.mouse.down();
    await expect(button).toHaveCSS(
      "background-color",
      await color(page, press),
    );
    await page.mouse.up();
    await expect(button).toHaveCSS(
      "background-color",
      await color(page, hover),
    );
  }
  await page.getByRole("switch", { name: "Disable button" }).click();
  await expect(standard).toBeDisabled();
});

test("switch thumb grows on hover, stretches on press, and retracts on release", async ({
  page,
}) => {
  await page.goto("/demo/switch");
  const control = page.getByRole("switch");
  const thumb = control.locator(".fluent-switch-thumb");
  await expect(thumb).toHaveCSS("width", "12px");
  await control.hover();
  await expect(thumb).toHaveCSS("scale", "1.2");
  await page.mouse.down();
  await expect(thumb).toHaveCSS("width", "14px");
  await page.mouse.up();
  await expect(control).toBeChecked();
  await expect(thumb).toHaveCSS("width", "12px");
  await expect(thumb).toHaveCSS("translate", "20px");
  await page.mouse.down();
  await expect(thumb).toHaveCSS("translate", "18px");
  await page.mouse.up();
  await expect(control).not.toBeChecked();
});

test("checkbox draws its checkmark and preserves the original controlled demo", async ({
  page,
}) => {
  await page.goto("/demo/checkbox");
  const check = page.getByRole("checkbox", {
    name: "Show Password",
    exact: true,
  });
  const stroke = check.locator("polyline");
  await expect(stroke).toHaveCSS("stroke-dashoffset", "70px");
  await check.click();
  await expect(check).toBeChecked();
  await expect(stroke).toHaveCSS("stroke-dashoffset", "0px");
  await expect(stroke).toHaveCSS("transition-duration", "0.2s");
  await check.hover();
  await expect(check).toHaveCSS(
    "background-color",
    await color(page, "color-mix(in oklab, var(--primary) 90%, transparent)"),
  );
  await page.mouse.down();
  await expect(check).toHaveCSS(
    "background-color",
    await color(page, "color-mix(in oklab, var(--primary) 80%, transparent)"),
  );
  await page.mouse.up();
  await page.getByRole("switch", { name: "Checked", exact: true }).click();
  await expect(page.getByRole("checkbox", { name: "Controled" })).toBeChecked();
  await page.getByRole("switch", { name: "Disabled", exact: true }).click();
  await expect(check).toBeDisabled();
});

test("radio dot scales differently for selection, hover, and press", async ({
  page,
}) => {
  await page.goto("/demo/radio");
  const radio = page.getByRole("radio", { name: "Option 1", exact: true });
  const dot = radio.locator(".fluent-radio-dot");
  const unchecked = page.getByRole("radio", { name: "Option 2", exact: true });
  await page.mouse.move(0, 0);
  const idleBackground = await unchecked.evaluate(
    (node) => getComputedStyle(node).backgroundColor,
  );
  await page
    .locator(".fluent-radio-label")
    .filter({ has: unchecked })
    .hover({
      position: { x: 60, y: 10 },
    });
  await expect(unchecked).not.toHaveCSS("background-color", idleBackground);
  await radio.click();
  const primary = await radio.evaluate((node) => {
    const sample = document.createElement("span");
    sample.style.backgroundColor = "var(--primary)";
    node.append(sample);
    const color = getComputedStyle(sample).backgroundColor;
    sample.remove();
    return color;
  });
  await expect(radio).toHaveCSS("background-color", primary);
  await page.mouse.move(0, 0);
  await expect(dot).toHaveCSS("transform", "matrix(0.6, 0, 0, 0.6, 0, 0)");
  await radio.hover();
  await expect(radio).toHaveCSS("background-color", primary);
  const label = page.locator(".fluent-radio-label").filter({ has: radio });
  await label.hover({ position: { x: 60, y: 10 } });
  await expect(radio).toHaveCSS("background-color", primary);
  await expect(dot).toHaveCSS("transform", "matrix(0.75, 0, 0, 0.75, 0, 0)");
  await page.mouse.down();
  await expect(dot).toHaveCSS("transform", "matrix(0.6, 0, 0, 0.6, 0, 0)");
  await page.mouse.up();
  await expect(
    page.getByRole("radio", { name: "Option 4", exact: true }),
  ).toBeDisabled();
});

test("password reveal lasts only while pressed; clear restores focus", async ({
  page,
}) => {
  await page.goto("/demo/textBox");
  const pin = page.getByPlaceholder("PIN");
  await expect(
    page.getByRole("button", { name: "Reveal password", includeHidden: true }),
  ).toBeHidden();
  await pin.fill("1234");
  const reveal = page.getByRole("button", { name: "Reveal password" });
  await reveal.hover();
  await page.mouse.down();
  await expect(pin).toHaveAttribute("type", "text");
  await page.mouse.up();
  await expect(pin).toHaveAttribute("type", "password");
  await page.mouse.down();
  await expect(pin).toHaveAttribute("type", "text");
  await page.mouse.move(0, 0);
  await expect(pin).toHaveAttribute("type", "password");
  await page.mouse.up();
  await reveal.focus();
  await page.keyboard.down("Space");
  await expect(pin).toHaveAttribute("type", "text");
  await page.keyboard.up("Space");
  await expect(pin).toHaveAttribute("type", "password");
  await page.getByRole("button", { name: "Clear text" }).last().click();
  await expect(pin).toHaveValue("");
  await expect(pin).toBeFocused();
});

test("email dropdown has original items, sizes, and disabled example", async ({
  page,
}) => {
  await page.goto("/demo/dropDownButton");
  const email = page
    .getByRole("button", { name: "Email", exact: true })
    .first();
  await email.click();
  await expect(page.getByRole("menuitem")).toHaveText([
    "Send",
    "Reply",
    "Reply All",
  ]);
  await page.keyboard.press("Escape");
  await page.getByRole("combobox", { name: "Size", exact: true }).click();
  await page.getByRole("option", { name: "Large", exact: true }).click();
  await expect(email).toHaveCSS("height", "40px");
  await expect(
    page.getByRole("button", { name: "Email", exact: true }).nth(1),
  ).toBeDisabled();
});

test("dialogs animate, trap focus, restore focus, and respect the titlebar backdrop rule", async ({
  page,
}) => {
  await page.goto("/demo/dialog");
  const triggers = page.getByRole("button", {
    name: "Edit Profile",
    exact: true,
  });
  await triggers.first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toHaveCSS("transition-duration", "0.2s, 0.2s");
  await expect(
    dialog.getByRole("heading", { name: "Edit profile", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  expect(
    await dialog.evaluate((node) => node.contains(document.activeElement)),
  ).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(triggers.first()).toBeFocused();
  await triggers.nth(1).click();
  await page.mouse.click(2, 2);
  await expect(dialog).toBeVisible();
  await page.getByRole("button", { name: "Cancel", exact: true }).click();
  await expect(dialog).not.toBeVisible();
});

test("original list ranges preserve separate selections and table rows are selectable", async ({
  page,
}) => {
  await page.goto("/demo/listView");
  const list = page.getByRole("listbox", { name: "People" }).first();
  await list.getByRole("option").nth(0).click();
  await list
    .getByRole("option")
    .nth(3)
    .click({ modifiers: ["Shift"] });
  await expect(list.locator('[aria-selected="true"]')).toHaveCount(4);
  await list
    .getByRole("option")
    .nth(7)
    .click({ modifiers: ["Control"] });
  await list
    .getByRole("option")
    .nth(9)
    .click({ modifiers: ["Control", "Shift"] });
  await expect(list.locator('[aria-selected="true"]')).toHaveCount(7);
  const container = page.locator("[data-reference-list-container]").first();
  await container.press("Home");
  await container.press("ArrowUp");
  await expect(list.getByRole("option").last()).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.goto("/demo/table");
  await expect(page.getByRole("columnheader")).toHaveText([
    "ID",
    "Name",
    "Email",
  ]);
  const rows = page.locator("tbody tr");
  await rows.nth(0).click();
  await rows.nth(2).click({ modifiers: ["Shift"] });
  await expect(page.locator('tbody tr[aria-selected="true"]')).toHaveCount(3);
});

test("SelectionMode uses the reference accent bar without a checkmark overlapping labels", async ({
  page,
}, testInfo) => {
  await page.goto("/demo/listView");
  const mode = page.getByRole("combobox", {
    name: "SelectionMode",
    exact: true,
  });
  await expect(mode).toHaveCSS("min-width", "128px");
  await expect(mode).toContainText("Auto");
  await mode.click();
  const popup = page.locator(".reference-select-popup");
  await expect(popup.getByRole("option")).toHaveText([
    "Auto",
    "Multiple",
    "Single",
  ]);
  await expect(
    popup.locator("svg, [data-icon], .reference-select-indicator"),
  ).toHaveCount(0);
  const selected = popup.getByRole("option", { name: "Auto", exact: true });
  await expect(selected).toHaveAttribute("aria-selected", "true");
  expect(
    await selected.evaluate((node) => ({
      width: getComputedStyle(node, "::before").width,
      left: getComputedStyle(node, "::before").left,
      padding: getComputedStyle(node).paddingLeft,
    })),
  ).toEqual({ width: "4px", left: "0px", padding: "7px" });
  const triggerBounds = await mode.boundingBox();
  const popupBounds = await popup.boundingBox();
  expect(triggerBounds).not.toBeNull();
  expect(popupBounds).not.toBeNull();
  if (triggerBounds && popupBounds) {
    expect(popupBounds.x).toBeCloseTo(triggerBounds.x, 0);
    expect(popupBounds.width).toBeCloseTo(triggerBounds.width, 0);
  }
  await popup.screenshot({ path: testInfo.outputPath("selection-mode.png") });
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(mode).toContainText("Multiple");
  const list = page
    .getByRole("listbox", { name: "People", exact: true })
    .first();
  await list.getByRole("option").nth(0).click();
  await list.getByRole("option").nth(1).click();
  await expect(list.locator('[aria-selected="true"]')).toHaveCount(2);
  await mode.click();
  await popup.getByRole("option", { name: "Single", exact: true }).click();
  await expect(mode).toContainText("Single");
  await list.getByRole("option").nth(2).click();
  await expect(list.locator('[aria-selected="true"]')).toHaveCount(1);
});

test("pivot tabs animate selection and retain the original content", async ({
  page,
}) => {
  await page.goto("/demo/tabs");
  await page.getByRole("tab", { name: "Plum", exact: true }).click();
  await expect(
    page
      .locator(".demo-preview")
      .first()
      .getByRole("tabpanel", { name: "Plum", exact: true }),
  ).toContainText("Plum");
  expect(
    await page
      .getByRole("tab", { name: "Plum", exact: true })
      .evaluate(
        (node) => getComputedStyle(node, "::before").transitionDuration,
      ),
  ).toBe("0.3s");
});

test("pivot indicators stay centered on package-manager tabs of different widths", async ({
  page,
}) => {
  await page.goto("/demo/button");
  for (const name of ["pnpm", "npm", "yarn", "bun"]) {
    const tab = page.getByRole("tab", { name, exact: true });
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    const offset = await tab.evaluate((node) => {
      const indicator = getComputedStyle(node, "::before");
      return (
        parseFloat(indicator.left) +
        parseFloat(indicator.width) / 2 -
        node.getBoundingClientRect().width / 2
      );
    });
    expect(Math.abs(offset)).toBeLessThan(0.5);
  }
});

test("source-code expanders retain the reference chevron hover target and documentation tabs", async ({
  page,
}, testInfo) => {
  await page.goto("/demo/button");
  const example = page.locator(".reference-example").first();
  const trigger = example.getByRole("button", {
    name: "Source code",
    exact: true,
  });
  const chevron = trigger.locator(".fluent-expander-chevron");
  await expect(trigger).toHaveCSS("height", "48px");
  await expect(chevron).toHaveCSS("width", "32px");
  const rowFill = await color(
    page,
    "color-mix(in oklab, var(--foreground) 5%, transparent)",
  );
  await trigger.hover();
  await expect(trigger).toHaveCSS("background-color", rowFill);
  await expect(chevron).toHaveCSS(
    "background-color",
    await color(page, "color-mix(in oklab, var(--foreground) 7%, transparent)"),
  );
  await page.mouse.down();
  await expect(chevron).toHaveCSS("background-color", rowFill);
  await page.mouse.up();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect(
    example.getByRole("tab", { name: "TSX", exact: true }),
  ).toBeVisible();
  await expect(
    example.getByRole("button", { name: "Copy code", exact: true }),
  ).toBeVisible();
  await expect(
    example.locator(".reference-code span[style]").first(),
  ).toBeVisible();
  await expect(
    page.getByRole("tab", { name: "CLI", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("tab", { name: "Manual", exact: true }),
  ).toBeDisabled();
  await page.getByRole("tab", { name: "npm", exact: true }).click();
  await expect(
    page.getByText("npm install @base-ui/react", { exact: true }),
  ).toBeVisible();
  await example.screenshot({
    path: testInfo.outputPath("source-expander.png"),
  });
});

test("titlebar dialog and pivot tabs retain the reference geometry and headings hide order prefixes", async ({
  page,
}, testInfo) => {
  await page.goto("/demo/dialog");
  const trigger = page
    .getByRole("button", { name: "Edit Profile", exact: true })
    .nth(1);
  await expect(trigger).toHaveCSS("height", "33px");
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveCSS("display", "grid");
  await expect(dialog).toHaveCSS("width", "425px");
  await expect(dialog.locator('[data-slot="dialog-titlebar"]')).toHaveCSS(
    "height",
    "28px",
  );
  const titlebar = dialog.locator('[data-slot="dialog-titlebar"]');
  const caption = titlebar.getByText("titlebar", { exact: true });
  await expect(caption).toHaveCSS("font-size", "14px");
  await expect(caption).toHaveCSS("line-height", "20px");
  await expect(caption).toHaveCSS("font-weight", "400");
  await expect(caption).toHaveCSS("padding-bottom", "4px");
  const close = dialog.getByRole("button", {
    name: "Close dialog",
    exact: true,
  });
  await expect(close).toHaveCSS("height", "28px");
  await expect(close).toHaveCSS("width", "48px");
  await expect(close.locator('[data-icon="ChromeClose"]')).toHaveCSS(
    "font-size",
    "10px",
  );
  await expect(
    dialog.getByRole("button", { name: "Save", exact: true }),
  ).toHaveCSS("height", "33px");
  await dialog.screenshot({ path: testInfo.outputPath("titlebar-dialog.png") });
  await close.hover();
  expect(
    await close.evaluate((node) => {
      const probe = document.createElement("span");
      probe.style.color = "var(--destructive)";
      node.append(probe);
      const matches =
        getComputedStyle(node).backgroundColor ===
        getComputedStyle(probe).color;
      probe.remove();
      return matches;
    }),
  ).toBe(true);
  await close.click();
  await expect(dialog).toBeHidden();
  await page.goto("/demo/tabs");
  const preview = page.locator(".demo-preview").first();
  const list = preview.getByRole("tablist");
  await expect(list).toHaveCSS("gap", "16px");
  await expect(
    preview.getByRole("tab", { name: "Pink", exact: true }),
  ).toHaveCSS("height", "32px");
  expect(
    await preview.evaluate((node) => {
      const listBox = node
        .querySelector('[role="tablist"]')
        ?.getBoundingClientRect();
      const panelBox = node
        .querySelector('[role="tabpanel"]')
        ?.getBoundingClientRect();
      return Math.round(
        (panelBox?.y ?? 0) - (listBox?.y ?? 0) - (listBox?.height ?? 0),
      );
    }),
  ).toBe(8);
  await preview.screenshot({ path: testInfo.outputPath("pivot-tabs.png") });
  await page.goto("/demo/textBox");
  await expect(
    page.getByRole("heading", { name: "With clear button.", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /1with clear button/i }),
  ).toHaveCount(0);
});

test("ComboBox expands its background and preserves selected-item alignment", async ({
  page,
}, testInfo) => {
  await page.goto("/demo/comboBox");
  const select = page.getByRole("combobox");
  await expect(select).toHaveJSProperty("tagName", "BUTTON");
  await expect(select).toContainText("Red");
  await select.click();
  const popup = page.locator(".reference-select-popup");
  const background = popup.locator(".reference-select-background");
  await expect(background).toHaveCSS(
    "animation-name",
    "reference-select-background-enter",
  );
  await expect(background).toBeVisible();
  const motion = await background.evaluate((node) => {
    const animation = node.getAnimations()[0];
    if (!animation) throw new Error("Missing background animation");
    animation.pause();
    const popup = node.parentElement;
    if (!popup) throw new Error("Missing popup");
    const frames = [0, 100, 200].map((time) => {
      animation.currentTime = time;
      const style = getComputedStyle(node);
      return {
        scale: new DOMMatrixReadOnly(style.transform).d,
        textTop: popup.querySelector('[role="option"]')?.getBoundingClientRect()
          .top,
      };
    });
    animation.finish();
    return { frames, popupAnimations: popup.getAnimations().length };
  });
  expect(motion.popupAnimations).toBe(0);
  const [start, middle, end] = motion.frames;
  expect(start.scale).toBeCloseTo(0.8);
  expect(middle.scale).toBeGreaterThan(start.scale);
  expect(middle.scale).toBeLessThan(end.scale);
  expect(end.scale).toBe(1);
  for (const frame of motion.frames) {
    expect(frame.textTop).toBe(start.textTop);
  }
  const triggerTextTop = await select.evaluate((node) => {
    const range = document.createRange();
    range.selectNodeContents(node.firstElementChild ?? node);
    return range.getBoundingClientRect().top;
  });
  const selectedTextTop = await popup
    .getByRole("option", { name: "Red", exact: true })
    .evaluate((node) => {
      const range = document.createRange();
      range.selectNodeContents(node.firstElementChild ?? node);
      return range.getBoundingClientRect().top;
    });
  // Base UI rounds popup coordinates to device pixels.
  expect(Math.abs(selectedTextTop - triggerTextTop)).toBeLessThanOrEqual(0.5);
  const triggerBounds = await select.boundingBox();
  const popupBounds = await popup.boundingBox();
  const backgroundBounds = await background.boundingBox();
  expect(triggerBounds).not.toBeNull();
  expect(popupBounds).not.toBeNull();
  expect(backgroundBounds).not.toBeNull();
  if (triggerBounds && popupBounds && backgroundBounds) {
    expect(popupBounds.x).toBeCloseTo(triggerBounds.x, 0);
    expect(popupBounds.width).toBeCloseTo(triggerBounds.width, 0);
    expect(backgroundBounds.x).toBeCloseTo(triggerBounds.x, 0);
    expect(backgroundBounds.width).toBeCloseTo(triggerBounds.width, 0);
    expect(backgroundBounds.y).toBeLessThanOrEqual(triggerBounds.y);
    expect(backgroundBounds.y + backgroundBounds.height).toBeGreaterThanOrEqual(
      triggerBounds.y + triggerBounds.height,
    );
  }
  await popup.screenshot({ path: testInfo.outputPath("combobox-popup.png") });
  await page.getByRole("option", { name: "Green", exact: true }).click();
  await expect(select).toContainText("Green");
  // End selections keep the outer edge fixed; middle selections expand both ways.
  for (const index of [0, 1, 2]) {
    await select.click();
    await popup.getByRole("option").nth(index).click();
    await select.click();
    const origin = await background.evaluate((node) => {
      const popup = node.parentElement;
      const selected = popup?.querySelector('[aria-selected="true"]');
      if (!popup || !selected) throw new Error("Missing selected option");
      const bounds = popup.getBoundingClientRect();
      const row = selected.getBoundingClientRect();
      return {
        actual: Number.parseFloat(
          getComputedStyle(node).transformOrigin.split(" ")[1],
        ),
        expected: !selected.previousElementSibling
          ? 0
          : !selected.nextElementSibling
            ? popup.clientHeight + 2 * popup.clientTop
            : row.top + row.height / 2 - bounds.top,
      };
    });
    expect(Math.abs(origin.actual - origin.expected)).toBeLessThanOrEqual(1);
    await page.keyboard.press("Escape");
  }
});

test("AutoSuggestBox keeps editable filtering separate from the Fluent ComboBox", async ({
  page,
}) => {
  await page.goto("/demo/autoSuggestBox");
  const input = page.getByRole("combobox", { name: "Choose a font" });
  await expect(input).toHaveJSProperty("tagName", "INPUT");
  await input.fill("Con");
  await expect(
    page.getByRole("option", { name: "Consolas", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("option", { name: "Arial", exact: true }),
  ).toBeHidden();
  await page.getByRole("option", { name: "Consolas", exact: true }).click();
  await expect(input).toHaveValue("Consolas");
});

test("navigation expands with animation and works on mobile; preferences persist", async ({
  page,
}) => {
  await page.goto("/demo");
  await page.getByRole("button", { name: "Basic input", exact: true }).click();
  await expect(
    page
      .getByRole("navigation")
      .getByRole("link", { name: "Button", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Button", exact: true })
    .click();
  await expect(page).toHaveURL(/\/demo\/button$/);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/demo");
  await expect(page.getByRole("complementary")).not.toBeVisible();
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Theming", exact: true })
    .click();
  await expect(page.getByRole("complementary")).not.toBeVisible();
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await page.getByRole("button", { name: /#e74856/i }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await expect(page.getByRole("button", { name: /#e74856/i })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page
    .getByRole("button", { name: "Default accent", exact: true })
    .click();
  await expect
    .poll(() =>
      page
        .locator("html")
        .evaluate((node) => node.style.getPropertyValue("--primary")),
    )
    .toBe("");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("cards, toggle buttons, dropdown arrows, and reduced motion states", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/demo");
  const tile = page.locator(".tile-card").first();
  await tile.hover();
  await expect(tile).toHaveCSS(
    "background-color",
    await color(page, "var(--card-transparent-active)"),
  );
  await page.mouse.down();
  await expect(tile).toHaveCSS(
    "background-color",
    await color(page, "var(--card-transparent)"),
  );
  await page.mouse.move(0, 0);
  await page.mouse.up();
  const info = page.locator(".info-card").first();
  await info.hover();
  await expect(info).toHaveCSS(
    "background-color",
    await color(page, "var(--card-transparent-hover)"),
  );
  await page.mouse.down();
  await expect(info).toHaveCSS(
    "background-color",
    await color(page, "var(--card-transparent-active)"),
  );
  await page.mouse.move(0, 0);
  await page.mouse.up();
  await page.goto("/demo/toggleButton");
  const toggle = page.getByRole("button", {
    name: "ToggleButton",
    exact: true,
  });
  await toggle.click();
  await page.mouse.move(0, 0);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(toggle).toHaveCSS(
    "background-color",
    await color(page, "var(--primary)"),
  );
  await toggle.hover();
  await expect(toggle).toHaveCSS(
    "background-color",
    await color(page, "var(--primary-hover)"),
  );
  await page.mouse.down();
  await expect(toggle).toHaveCSS(
    "background-color",
    await color(page, "var(--primary-active)"),
  );
  await page.mouse.up();
  await page.goto("/demo/dropDownButton");
  const email = page
    .getByRole("button", { name: "Email", exact: true })
    .first();
  await email.hover();
  await expect(email.locator('[data-icon="ChevronDown"]')).toHaveCSS(
    "translate",
    "0px 2px",
  );
  await email.click();
  await expect(page.getByRole("menu")).toHaveCSS("animation-duration", "0.25s");
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/dialog");
  await expect(page.locator(".gallery-view")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page
    .getByRole("button", { name: "Edit Profile", exact: true })
    .first()
    .click();
  expect(
    await page
      .getByRole("dialog")
      .evaluate((node) =>
        parseFloat(getComputedStyle(node).transitionDuration),
      ),
  ).toBeLessThanOrEqual(0.00001);
});

test("search clears controlled text and slider thumb responds to hover and dragging", async ({
  page,
}) => {
  await page.goto("/demo");
  const search = page.getByRole("textbox", { name: "Search components" });
  await search.fill("checkbox");
  await expect(
    page
      .getByRole("navigation")
      .getByRole("link", { name: "CheckBox", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear text", exact: true }).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
  await expect(
    page
      .getByRole("navigation")
      .getByRole("link", { name: "Home", exact: true }),
  ).toBeVisible();
  await page.goto("/demo/slider");
  const thumb = page.locator('[data-slot="slider-thumb"]').first();
  await thumb.hover();
  const dotTransform = () =>
    thumb.evaluate(
      (element) => getComputedStyle(element, "::before").transform,
    );
  await expect.poll(dotTransform).toBe("matrix(1.3, 0, 0, 1.3, 0, 0)");
  await page.mouse.down();
  await expect.poll(dotTransform).toBe("matrix(0.8, 0, 0, 0.8, 0, 0)");
  await page.mouse.up();
  await expect.poll(dotTransform).toBe("matrix(1.3, 0, 0, 1.3, 0, 0)");
  const slider = page.getByRole("slider", { name: "Volume" });
  const before = Number(await slider.getAttribute("aria-valuenow"));
  await slider.focus();
  await slider.press("ArrowRight");
  await expect(slider).toHaveAttribute("aria-valuenow", String(before + 1));
});
