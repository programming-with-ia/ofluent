import { expect, test } from "@playwright/test";

test("range thumbs have independent values, tooltips and keyboard limits", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  const minimum = page.getByRole("slider", {
    name: "Minimum value",
    exact: true,
  });
  const maximum = page.getByRole("slider", {
    name: "Maximum value",
    exact: true,
  });
  const tooltip = page.locator('[data-slot="tooltip-content"]');
  await expect(minimum).toHaveValue("25");
  await expect(maximum).toHaveValue("45");
  await minimum.press("ArrowRight");
  await expect(minimum).toHaveValue("26");
  await expect(maximum).toHaveValue("45");
  await expect(tooltip).toHaveText("26");
  await minimum.press("End");
  await expect(minimum).toHaveValue("45");
  await minimum.press("Home");
  await expect(minimum).toHaveValue("0");
  await maximum.press("ArrowRight");
  await expect(maximum).toHaveValue("46");
  await expect(
    page.locator('[data-slot="tooltip-content"][data-open]'),
  ).toHaveText("46");
  await maximum.press("End");
  await expect(maximum).toHaveValue("100");
  await maximum.blur();
  await expect(tooltip).toHaveCount(0);
  const root = page.locator('[data-slot="slider"]').filter({ has: minimum });
  const thumb = root.locator('[data-slot="slider-thumb"]').last();
  await thumb.hover();
  const bounds = await thumb.boundingBox();
  if (!bounds) throw new Error("Missing range thumb");
  await page.mouse.move(
    bounds.x + bounds.width / 2,
    bounds.y + bounds.height / 2,
  );
  await page.mouse.down();
  await page.mouse.move(
    bounds.x + bounds.width / 2 - 20,
    bounds.y + bounds.height / 2,
    { steps: 4 },
  );
  await expect(tooltip).toHaveCount(1);
  await expect(tooltip).toHaveText(await maximum.inputValue());
  await expect
    .poll(() =>
      thumb.evaluate(
        (element) => getComputedStyle(element, "::before").transform,
      ),
    )
    .toBe("matrix(0.8, 0, 0, 0.8, 0, 0)");
  await expect
    .poll(() =>
      root
        .locator('[data-slot="slider-thumb"]')
        .first()
        .evaluate((element) => getComputedStyle(element, "::before").transform),
    )
    .toBe("none");
  await page.mouse.up();
  const example = page.locator(".reference-example").filter({ has: minimum });
  await expect(
    example.getByRole("switch", { name: "Disable control" }),
  ).toHaveCount(0);
});

test("steps and marks align with a nonzero minimum and update the visible value", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  const input = page.getByRole("slider", { name: "Font weight", exact: true });
  const root = page.locator('[data-slot="slider"]').filter({ has: input });
  const output = root.locator("output").first();
  await expect(input).toHaveValue("400");
  await expect(output).toHaveText("400");
  await root.scrollIntoViewIfNeeded();
  const positions = await root.evaluate((element) => {
    const trackElement = element.querySelector('[data-slot="slider-track"]');
    if (!trackElement) throw new Error("Missing track");
    const track = trackElement.getBoundingClientRect();
    return [
      ...element.querySelectorAll('[data-slot="slider-mark-labels"] > span'),
    ].map((label, index) => {
      const bounds = label.getBoundingClientRect();
      return {
        text: label.textContent,
        actual: bounds.x + bounds.width / 2,
        expected: track.x + (index / 8) * track.width,
      };
    });
  });
  expect(positions.map((position) => position.text)).toEqual([
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ]);
  await expect(root.locator('[data-slot="slider-mark"]')).toHaveCount(9);
  for (const position of positions)
    expect(Math.abs(position.actual - position.expected)).toBeLessThan(1);
  await input.press("ArrowRight");
  await expect(input).toHaveValue("500");
  await input.press("PageUp");
  await expect(input).toHaveValue("700");
  await input.press("Shift+ArrowLeft");
  await expect(input).toHaveValue("500");
  await expect(output).toHaveText("500");
  await input.press("Home");
  await expect(input).toHaveValue("100");
  await input.press("End");
  await expect(input).toHaveValue("900");
  const example = page.locator(".reference-example").filter({ has: input });
  await expect(
    example.getByRole("switch", { name: "Disable control" }),
  ).toHaveCount(0);
});

test("slider hover waits 300ms and cancels when the pointer leaves", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 1000));
  const thumb = page.locator('[data-slot="slider-thumb"]').first();
  const tooltip = page.locator('[data-slot="tooltip-content"]');
  await thumb.hover();
  await page.clock.runFor(200);
  await expect(tooltip).toHaveCount(0);
  await page.getByRole("heading", { name: "Slider", exact: true }).hover();
  await page.clock.runFor(400);
  await expect(tooltip).toHaveCount(0);
  await thumb.hover();
  await page.clock.runFor(299);
  await expect(tooltip).toHaveCount(0);
  await page.clock.runFor(1);
  await expect(tooltip).toHaveCount(1);
});

test("dragging keeps the value open and release closes it despite pointer focus", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  const tooltip = page.locator('[data-slot="tooltip-content"]');
  for (const [name, vertical] of [
    ["Volume", false],
    ["Brightness", true],
  ] as const) {
    const input = page.getByRole("slider", { name, exact: true });
    const root = page.locator('[data-slot="slider"]').filter({ has: input });
    const thumbElement = root.locator('[data-slot="slider-thumb"]');
    // Let Playwright scroll the thumb into view and wait for a stable layout
    // before using viewport coordinates for the drag.
    await thumbElement.hover();
    const thumb = await thumbElement.boundingBox();
    if (!thumb) throw new Error("Missing thumb");
    await page.mouse.move(
      thumb.x + thumb.width / 2,
      thumb.y + thumb.height / 2,
    );
    await page.mouse.down();
    await expect(tooltip).toBeVisible();
    await page.mouse.move(
      thumb.x + thumb.width / 2 + (vertical ? 0 : 40),
      thumb.y + thumb.height / 2 - (vertical ? 40 : 0),
      { steps: 5 },
    );
    await expect(tooltip).toHaveText(await input.inputValue());
    await page.mouse.up();
    await expect(input).toBeFocused();
    await expect(tooltip).toBeHidden();
    // It stays closed even when the released pointer remains over the thumb.
    await expect(tooltip).toHaveCount(0);
    await input.press(vertical ? "ArrowUp" : "ArrowRight");
    await expect(tooltip).toBeVisible();
    await input.blur();
    await expect(tooltip).toBeHidden();
  }
});

test("slider value tooltips follow the thumb and update for keyboard input", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  for (const [name, side, initial, next, key] of [
    ["Volume", "top", "50", "51", "ArrowRight"],
    ["Level", "bottom", "5", "5.5", "ArrowRight"],
    ["Brightness", "left", "60", "61", "ArrowUp"],
    ["Contrast", "right", "40", "41", "ArrowUp"],
  ]) {
    const input = page.getByRole("slider", { name, exact: true });
    const root = page.locator('[data-slot="slider"]').filter({ has: input });
    await root.locator('[data-slot="slider-thumb"]').hover();
    const tooltip = page.locator('[data-slot="tooltip-content"]');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText(initial);
    await expect(tooltip).toHaveAttribute("data-side", side);
    await input.press(key);
    await expect(tooltip).toHaveText(next);
    await input.press("Escape");
    await expect(tooltip).toBeHidden();
    await input.blur();
  }
  await page.getByRole("switch", { name: "Disable control" }).first().click();
  await expect(page.locator('[data-slot="tooltip-content"]')).toHaveCount(0);
});

test("slider thumbs have visible surfaces and stay centered on their tracks", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  for (const thumb of await page.locator('[data-slot="slider-thumb"]').all()) {
    await thumb.scrollIntoViewIfNeeded();
    await expect(thumb).toBeVisible();
    await expect(thumb).toHaveCSS("width", "22px");
    await expect(thumb).toHaveCSS("height", "22px");
    await expect(thumb).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    expect(
      await thumb.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        const top = document.elementFromPoint(
          bounds.x + bounds.width / 2,
          bounds.y + bounds.height / 2,
        );
        return top === element || element.contains(top);
      }),
    ).toBe(true);
  }
  await page.screenshot({ path: "test-results/slider-surface.png" });
});

test("slider supports controlled values, decimal steps and keyboard limits", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  const volume = page.getByRole("slider", { name: "Volume", exact: true });
  await volume.focus();
  await volume.press("ArrowRight");
  await expect(volume).toHaveValue("51");
  await expect(page.getByText("Volume: 51", { exact: true })).toBeVisible();
  await volume.press("End");
  await volume.press("ArrowRight");
  await expect(volume).toHaveValue("100");
  await volume.press("Home");
  await expect(volume).toHaveValue("0");
  const level = page.getByRole("slider", { name: "Level", exact: true });
  await level.press("ArrowRight");
  await expect(level).toHaveValue("5.5");
  const brightness = page.getByRole("slider", {
    name: "Brightness",
    exact: true,
  });
  await brightness.press("ArrowUp");
  await expect(brightness).toHaveValue("61");
});

test("clicking and dragging tracks works in both orientations", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  for (const [name, vertical] of [
    ["Volume", false],
    ["Brightness", true],
  ] as const) {
    const input = page.getByRole("slider", { name, exact: true });
    const root = page.locator('[data-slot="slider"]').filter({ has: input });
    const track = await root
      .locator('[data-slot="slider-track"]')
      .boundingBox();
    if (!track) throw new Error("Missing track");
    const x = vertical
      ? track.x + track.width / 2
      : track.x + track.width * 0.75;
    const y = vertical
      ? track.y + track.height * 0.25
      : track.y + track.height / 2;
    await page.mouse.click(x, y);
    await expect
      .poll(async () => Math.abs(Number(await input.inputValue()) - 75))
      .toBeLessThanOrEqual(1);
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(
      vertical ? x : track.x,
      vertical ? track.y + track.height : y,
      { steps: 8 },
    );
    await page.mouse.up();
    await expect(input).toHaveValue("0");
  }
});

test("disabled sliders cannot receive focus or change via track clicks", async ({
  page,
}) => {
  await page.goto("/demo/slider");
  await page.getByRole("switch", { name: "Disable control" }).first().click();
  for (const name of ["Volume", "Level", "Brightness"]) {
    const input = page.getByRole("slider", { name, exact: true });
    const initial = await input.inputValue();
    await expect(input).toBeDisabled();
    await input.evaluate((element) => (element as HTMLInputElement).focus());
    await expect(input).not.toBeFocused();
    const root = page.locator('[data-slot="slider"]').filter({ has: input });
    await root.locator('[data-slot="slider-control"]').click();
    await expect(input).toHaveValue(initial);
  }
  await page.getByRole("switch", { name: "Disable control" }).first().click();
  const volume = page.getByRole("slider", { name: "Volume", exact: true });
  await volume.press("ArrowRight");
  await expect(volume).toHaveValue("51");
});
