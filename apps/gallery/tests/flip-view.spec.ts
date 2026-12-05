import { expect, test } from "@playwright/test";

test("photo and controlled views animate between slides", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/demo/flipView");
  for (const name of [
    "Landscape photos",
    "Discover features",
    "Vertical photos",
  ]) {
    const view = page.getByRole("region", { name });
    await view.scrollIntoViewIfNeeded();
    await expect(view.getByRole("button", { name: "Next item" })).toBeEnabled();
    const samples = await view.evaluate(async (node) => {
      const track = node.querySelector<HTMLElement>(".fluent-flip-view-track");
      if (!track) throw new Error("Missing slide track");
      node.querySelector<HTMLButtonElement>("[data-next]")?.click();
      const positions: number[] = [];
      const times: number[] = [];
      const vertical = node.getAttribute("data-orientation") === "vertical";
      const start = performance.now();
      while (performance.now() - start < 650) {
        await new Promise(requestAnimationFrame);
        times.push(performance.now() - start);
        const matrix = new DOMMatrixReadOnly(getComputedStyle(track).transform);
        positions.push(vertical ? matrix.m42 : matrix.m41);
      }
      return {
        positions,
        times,
        width: vertical ? node.clientHeight : node.clientWidth,
      };
    });
    expect(
      new Set(samples.positions.map((position) => Math.round(position))).size,
    ).toBeGreaterThan(3);
    expect(
      samples.positions.some(
        (position) =>
          Math.abs(position) > 1 && Math.abs(position) < samples.width - 1,
      ),
    ).toBe(true);
    // Qt OutCubic is 87.5% complete at 250ms and finishes at 500ms.
    // Allow one rendered frame of interpolation and scheduling tolerance.
    for (let index = 0; index < samples.times.length; index++) {
      const time = samples.times[index];
      if (time < 100 || time > 450) continue;
      const expected = 1 - (1 - time / 500) ** 3;
      expect(
        Math.abs(Math.abs(samples.positions[index]) / samples.width - expected),
      ).toBeLessThan(0.09);
    }
    expect(Math.abs(samples.positions.at(-1) ?? 0)).toBeCloseTo(
      samples.width,
      1,
    );
    await expect(view).toHaveAttribute("data-selected-index", "1");
    await expect
      .poll(() =>
        view
          .locator(".fluent-flip-view-track")
          .evaluate((node) =>
            Math.round(
              Math.abs(
                getComputedStyle(node).flexDirection === "column"
                  ? new DOMMatrixReadOnly(getComputedStyle(node).transform).m42
                  : new DOMMatrixReadOnly(getComputedStyle(node).transform).m41,
              ),
            ),
          ),
      )
      .toBe(samples.width);
  }
});

test("reversing a slide change continues from its visible position", async ({
  page,
}) => {
  await page.goto("/demo/flipView");
  const view = page.getByRole("region", { name: "Landscape photos" });
  await expect(view.getByRole("button", { name: "Next item" })).toBeEnabled();
  const positions = await view.evaluate(async (node) => {
    const track = node.querySelector<HTMLElement>(".fluent-flip-view-track");
    if (!track) throw new Error("Missing slide track");
    const position = () =>
      new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
    node.querySelector<HTMLButtonElement>("[data-next]")?.click();
    const start = performance.now();
    while (performance.now() - start < 150)
      await new Promise(requestAnimationFrame);
    const before = position();
    node.querySelector<HTMLButtonElement>("button:not([data-next])")?.click();
    const after = position();
    while (performance.now() - start < 800)
      await new Promise(requestAnimationFrame);
    return { before, after, final: position() };
  });
  expect(Math.abs(positions.before)).toBeGreaterThan(20);
  expect(Math.abs(positions.after - positions.before)).toBeLessThan(1);
  expect(positions.final).toBeCloseTo(0, 1);
  await expect(view).toHaveAttribute("data-selected-index", "0");
});

test("photo navigation, endpoint arrows, disabled state, loop, and source", async ({
  page,
}) => {
  await page.goto("/demo/flipView");
  const view = page.getByRole("region", { name: "Landscape photos" });
  const next = view.getByRole("button", { name: "Next item" });
  const previous = view.getByRole("button", { name: "Previous item" });
  await expect(previous).toBeDisabled();
  await view.hover();
  await expect(next).toHaveCSS("width", "16px");
  await expect(next).toHaveCSS("height", "38px");
  await next.click();
  await expect(view).toHaveAttribute("data-selected-index", "1");
  await expect(
    view.getByRole("group", { name: "2 of 5: grapes" }),
  ).toBeVisible();
  await view.focus();
  await page.keyboard.press("End");
  await expect(view).toHaveAttribute("data-selected-index", "4");
  await expect(next).toBeDisabled();
  await page.getByRole("switch", { name: "Loop", exact: true }).check();
  await expect(next).toBeEnabled();
  await view.focus();
  await page.keyboard.press("ArrowRight");
  await expect(view).toHaveAttribute("data-selected-index", "0");
  await page
    .getByRole("switch", { name: "Disable control", exact: true })
    .first()
    .check();
  await expect(view).toHaveAttribute("aria-disabled", "true");
  await expect(next).toBeDisabled();
  await expect(previous).toBeDisabled();
  await expect(
    page.getByText("pnpm add embla-carousel-react", { exact: true }),
  ).toBeVisible();
});

test("controlled custom content, API reset, RTL, and nested keyboard handling", async ({
  page,
}) => {
  await page.goto("/demo/flipView");
  const view = page.getByRole("region", { name: "Discover features" });
  await view.scrollIntoViewIfNeeded();
  await view.focus();
  await page.keyboard.press("ArrowRight");
  await expect(view).toHaveAttribute("data-selected-index", "1");
  const action = view.getByRole("button", { name: "Try create" });
  await action.focus();
  await page.keyboard.press("ArrowRight");
  await expect(view).toHaveAttribute("data-selected-index", "1");
  await action.click();
  await expect(page.getByRole("status", { name: "Action result" })).toHaveText(
    "Create selected",
  );
  await page.getByRole("button", { name: "Reset with API" }).click();
  await expect(view).toHaveAttribute("data-selected-index", "0");
  await page.getByRole("switch", { name: "Right to left" }).check();
  await view.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(view).toHaveAttribute("data-selected-index", "1");
  await expect(view).toHaveAttribute("dir", "rtl");
  await page.getByRole("combobox", { name: "Selected item" }).click();
  await page.getByRole("option", { name: "Share", exact: true }).click();
  await expect(view).toHaveAttribute("data-selected-index", "2");
  await expect(view.locator(".fluent-flip-view-slide[inert]")).toHaveCount(2);
});

test("vertical navigation, reduced motion, and narrow layout", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 560, height: 900 });
  await page.goto("/demo/flipView");
  const view = page.getByRole("region", { name: "Vertical photos" });
  await view.scrollIntoViewIfNeeded();
  await view.focus();
  await page.keyboard.press("ArrowDown");
  await expect(view).toHaveAttribute("data-selected-index", "1");
  await expect(view.getByRole("button", { name: "Next item" })).toHaveCSS(
    "width",
    "38px",
  );
  expect(
    await view
      .getByRole("button", { name: "Next item" })
      .evaluate((node) =>
        Number.parseFloat(getComputedStyle(node).transitionDuration),
      ),
  ).toBeLessThan(0.001);
  const bounds = await view.boundingBox();
  expect(bounds?.width).toBeLessThanOrEqual(560);
  await page.keyboard.press("Home");
  await expect(view).toHaveAttribute("data-selected-index", "0");
});

test("pointer dragging selects the next photo", async ({ page }) => {
  await page.goto("/demo/flipView");
  const view = page.getByRole("region", { name: "Landscape photos" });
  await view.scrollIntoViewIfNeeded();
  const box = await view.boundingBox();
  if (!box) throw new Error("FlipView has no bounds");
  await expect(view.getByRole("button", { name: "Next item" })).toBeEnabled();
  await page.mouse.move(box.x + box.width * 0.8, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height / 2, {
    steps: 15,
  });
  await page.mouse.up();
  await expect(view).toHaveAttribute("data-selected-index", "1");
});
