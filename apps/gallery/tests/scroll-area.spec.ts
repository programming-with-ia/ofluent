import { expect, type Page, test } from "@playwright/test";

function area(page: Page, name: string) {
  const viewport = page.getByRole("region", { name, exact: true });
  const root = viewport.locator("..");
  return {
    viewport,
    root,
    vertical: root.locator(
      '[data-slot="scrollbar"][data-orientation="vertical"]',
    ),
    horizontal: root.locator(
      '[data-slot="scrollbar"][data-orientation="horizontal"]',
    ),
  };
}

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 1400 });
  await page.goto("/demo/scrollbar");
});

test("indicator expands on track hover; arrows repeat, stop, and preserve viewport focus", async ({
  page,
}) => {
  const { viewport, vertical, horizontal } = area(page, "People");
  await expect(vertical).toBeAttached();
  await expect(horizontal).toHaveCount(0);
  const thumb = vertical.locator('[data-slot="scrollbar-thumb"]');
  await viewport.hover();
  await expect
    .poll(() => thumb.evaluate((el) => getComputedStyle(el, "::before").width))
    .toBe("2px");
  const down = vertical.locator('[data-slot="scrollbar-button"][data-end]');
  await vertical.hover();
  await down.hover();
  await expect
    .poll(() => thumb.evaluate((el) => getComputedStyle(el, "::before").width))
    .toBe("8px");
  const viewportBox = await viewport.boundingBox();
  const trackBox = await vertical.boundingBox();
  if (!viewportBox || !trackBox)
    throw new Error("Missing scroll area geometry");
  expect(trackBox.y - viewportBox.y).toBeCloseTo(2);
  expect(
    viewportBox.x + viewportBox.width - trackBox.x - trackBox.width,
  ).toBeCloseTo(2);
  expect(
    viewportBox.y + viewportBox.height - trackBox.y - trackBox.height,
  ).toBeCloseTo(2);
  expect(
    await vertical.evaluate((el) => getComputedStyle(el).borderRadius),
  ).toBe("6px");
  expect(
    await thumb.evaluate((el) =>
      Number.parseFloat(getComputedStyle(el, "::before").borderTopLeftRadius),
    ),
  ).toBeGreaterThanOrEqual(4);
  expect(await down.evaluate((el) => getComputedStyle(el).paddingBottom)).toBe(
    "4px",
  );
  await viewport.focus();
  await page.mouse.down();
  await expect
    .poll(() => viewport.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(48);
  await page.mouse.up();
  const stopped = await viewport.evaluate((el) => el.scrollTop);
  await page.waitForTimeout(250);
  expect(await viewport.evaluate((el) => el.scrollTop)).toBe(stopped);
  await expect(viewport).toBeFocused();

  await down.click();
  expect(await viewport.evaluate((el) => el.scrollTop)).toBe(stopped + 16);
  await page.mouse.down();
  await down.dispatchEvent("pointercancel", {
    pointerId: 1,
    pointerType: "mouse",
  });
  const cancelled = await viewport.evaluate((el) => el.scrollTop);
  await page.waitForTimeout(600);
  expect(await viewport.evaluate((el) => el.scrollTop)).toBe(cancelled);
  await page.mouse.up();

  await viewport.evaluate((el) => {
    el.scrollTop = el.scrollHeight;
  });
  const end = await viewport.evaluate((el) => el.scrollTop);
  await down.click();
  expect(await viewport.evaluate((el) => el.scrollTop)).toBe(end);
});

test("track clicks and thumb dragging move content while keyboard and wheel remain available", async ({
  page,
}) => {
  const { viewport, vertical } = area(page, "People");
  await expect(vertical).toBeAttached();
  await vertical.hover();
  const box = await vertical.boundingBox();
  if (!box) throw new Error("Missing scrollbar");
  await page.mouse.click(box.x + box.width / 2, box.y + box.height * 0.65);
  await expect
    .poll(() => viewport.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(100);
  const thumb = await vertical
    .locator('[data-slot="scrollbar-thumb"]')
    .boundingBox();
  if (!thumb) throw new Error("Missing thumb");
  const before = await viewport.evaluate((el) => el.scrollTop);
  await page.mouse.move(thumb.x + thumb.width / 2, thumb.y + thumb.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    thumb.x + thumb.width / 2,
    thumb.y + thumb.height / 2 - 35,
    { steps: 5 },
  );
  await page.mouse.up();
  expect(await viewport.evaluate((el) => el.scrollTop)).toBeLessThan(before);
  await viewport.focus();
  await page.keyboard.press("Home");
  await expect.poll(() => viewport.evaluate((el) => el.scrollTop)).toBe(0);
  await page.keyboard.press("ArrowDown");
  await expect
    .poll(() => viewport.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(0);
  await viewport.hover();
  await page.waitForTimeout(200);
  await page.mouse.wheel(0, 250);
  await expect
    .poll(() => viewport.evaluate((el) => el.scrollTop))
    .toBeGreaterThan(100);
});

test("horizontal and RTL arrows follow logical direction and dragging stays synchronized", async ({
  page,
}) => {
  for (const [name, sign] of [
    ["Horizontal cards", 1],
    ["RTL cards", -1],
  ] as const) {
    const { viewport, horizontal, vertical } = area(page, name);
    await expect(horizontal).toBeAttached();
    await expect(vertical).toHaveCount(0);
    const end = horizontal.locator('[data-slot="scrollbar-button"][data-end]');
    await horizontal.hover();
    await end.hover();
    await end.click();
    expect(await viewport.evaluate((el) => el.scrollLeft)).toBe(sign * 16);
    const viewportBox = await viewport.boundingBox();
    const trackBox = await horizontal.boundingBox();
    if (!viewportBox || !trackBox)
      throw new Error("Missing horizontal geometry");
    expect(trackBox.x - viewportBox.x).toBeCloseTo(2);
    expect(
      viewportBox.x + viewportBox.width - trackBox.x - trackBox.width,
    ).toBeCloseTo(2);
    expect(
      viewportBox.y + viewportBox.height - trackBox.y - trackBox.height,
    ).toBeCloseTo(2);
    expect(
      await end.evaluate((el) => getComputedStyle(el).paddingInlineEnd),
    ).toBe("4px");
    await viewport.evaluate((el, value) => {
      el.scrollLeft = value;
    }, sign * 400);
    const thumb = await horizontal
      .locator('[data-slot="scrollbar-thumb"]')
      .boundingBox();
    if (!thumb) throw new Error("Missing horizontal thumb");
    await page.mouse.move(
      thumb.x + thumb.width / 2,
      thumb.y + thumb.height / 2,
    );
    await page.mouse.down();
    await page.mouse.move(
      thumb.x + thumb.width / 2 + sign * 30,
      thumb.y + thumb.height / 2,
      { steps: 5 },
    );
    await page.mouse.up();
    expect(
      Math.abs(await viewport.evaluate((el) => el.scrollLeft)),
    ).toBeGreaterThan(400);
  }
});

test("overflow responds to content changes and viewport resize; two axes keep corner space", async ({
  page,
}) => {
  const changing = area(page, "Changing content");
  await expect(changing.vertical).toHaveCount(0);
  await expect(changing.viewport).toHaveAttribute("tabindex", "-1");
  await page.getByRole("button", { name: "Add content", exact: true }).click();
  await expect(changing.vertical).toBeAttached();
  await expect(changing.viewport).toHaveAttribute("tabindex", "0");
  await changing.root.evaluate((el) => {
    el.style.height = "1000px";
  });
  await expect(changing.vertical).toHaveCount(0);
  await changing.root.evaluate((el) => {
    el.style.height = "128px";
  });
  await expect(changing.vertical).toBeAttached();
  await page
    .getByRole("button", { name: "Remove content", exact: true })
    .click();
  await expect(changing.vertical).toHaveCount(0);
  const grid = area(page, "Project grid");
  await expect(grid.vertical).toBeAttached();
  await expect(grid.horizontal).toBeAttached();
  const v = await grid.vertical.boundingBox();
  const h = await grid.horizontal.boundingBox();
  if (!v || !h) throw new Error("Missing grid scrollbars");
  expect(v.y + v.height).toBeLessThanOrEqual(h.y + 1);
  expect(h.x + h.width).toBeLessThanOrEqual(v.x + 1);
});

test("thumb stays clear of arrow buttons at both scroll limits", async ({
  page,
}) => {
  for (const name of ["People", "Horizontal cards", "RTL cards"]) {
    const { viewport, vertical, horizontal } = area(page, name);
    const isVertical = name === "People";
    const track = isVertical ? vertical : horizontal;
    const thumb = track.locator('[data-slot="scrollbar-thumb"]');
    for (const atEnd of [false, true]) {
      await viewport.evaluate((el, end) => {
        el.scrollTop = end ? el.scrollHeight : 0;
        el.scrollLeft = end
          ? el.scrollWidth * (getComputedStyle(el).direction === "rtl" ? -1 : 1)
          : 0;
      }, atEnd);
      const button = track.locator(
        atEnd
          ? '[data-slot="scrollbar-button"][data-end]'
          : '[data-slot="scrollbar-button"]:not([data-end])',
      );
      await expect
        .poll(async () => {
          const t = await thumb.boundingBox();
          const b = await button.boundingBox();
          if (!t || !b) throw new Error("Missing scrollbar geometry");
          if (isVertical)
            return atEnd ? b.y - t.y - t.height : t.y - b.y - b.height;
          const right = atEnd !== (name === "RTL cards");
          return right ? b.x - t.x - t.width : t.x - b.x - b.width;
        })
        .toBeCloseTo(2, 1);
    }
  }
});

test("reduced motion and forced colors have usable scrollbar styles", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  const { vertical } = area(page, "People");
  await vertical.hover();
  await expect
    .poll(() =>
      vertical.evaluate((el) =>
        Number.parseFloat(getComputedStyle(el).transitionDuration),
      ),
    )
    .toBeLessThan(0.001);
  expect(
    await vertical.evaluate((el) => getComputedStyle(el).forcedColorAdjust),
  ).toBe("none");
});
