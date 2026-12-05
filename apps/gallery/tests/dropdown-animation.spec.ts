import { expect, test } from "@playwright/test";

for (const side of ["bottom", "top"] as const) {
  test(`DropdownMenu reveals a sliding layout toward the ${side}`, async ({
    page,
  }) => {
    await page.goto("/demo/dropDownButton");
    const trigger = page
      .getByRole("button", { name: "Email", exact: true })
      .first();
    if (side === "top") {
      await trigger.evaluate((node) => {
        Object.assign(node.style, {
          position: "fixed",
          bottom: "8px",
          left: "700px",
          zIndex: "100",
        });
      });
    }
    await trigger.click();
    const popup = page.locator(".reference-menu-popup");
    await expect(popup).toHaveAttribute("data-side", side);
    const result = await popup.evaluate((node) => {
      const animation = node
        .getAnimations()
        .find((item) => item instanceof CSSAnimation);
      if (!animation) throw new Error("Missing menu entrance animation");
      animation.pause();
      const wrapper = node.parentElement;
      if (!wrapper) throw new Error("Missing menu clipping container");
      const frames = [0, 125, 250].map((time) => {
        animation.currentTime = time;
        const style = getComputedStyle(node);
        const matrix = new DOMMatrixReadOnly(style.transform);
        const clip = wrapper.getBoundingClientRect();
        return {
          y: matrix.f,
          scale: matrix.a,
          opacity: Number(style.opacity),
          clipTop: clip.top,
          clipBottom: clip.bottom,
          height: node.getBoundingClientRect().height,
          itemHeight: node
            .querySelector('[role="menuitem"]')
            ?.getBoundingClientRect().height,
        };
      });
      const duration = animation.effect?.getTiming().duration;
      animation.finish();
      return { frames, duration, overflow: getComputedStyle(wrapper).overflow };
    });
    expect(result.duration).toBe(250);
    expect(result.overflow).toBe("hidden");
    const [start, middle, end] = result.frames;
    expect(start.y).toBeCloseTo(
      ((side === "bottom" ? -1 : 1) * start.height) / 2,
      2,
    );
    // OutQuad has covered 75% of the distance halfway through the animation.
    expect(middle.y).toBeCloseTo(start.y * 0.25, 2);
    expect(end.y).toBe(0);
    for (const frame of result.frames) {
      expect(frame.scale).toBe(1);
      expect(frame.opacity).toBe(1);
      expect(frame.clipTop).toBe(start.clipTop);
      expect(frame.clipBottom).toBe(start.clipBottom);
      expect(frame.itemHeight).toBe(start.itemHeight);
    }
    await page.keyboard.press("Escape");
    await expect(popup).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await trigger.click();
    await expect(popup).toHaveCount(0);
  });
}

test("DropdownMenu supports keyboard selection and reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/dropDownButton");
  const trigger = page
    .getByRole("button", { name: "Email", exact: true })
    .first();
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("menu")).toHaveCSS("animation-name", "none");
  await expect(
    page.getByRole("menuitem", { name: "Send", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("menuitem", { name: "Reply", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("menu")).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

for (const side of ["bottom", "top"] as const) {
  test(`AutoSuggestBox masks its slide toward the ${side} without restarting on filtering`, async ({
    page,
  }) => {
    await page.goto("/demo/autoSuggestBox");
    const input = page.getByRole("combobox", { name: "Choose a font" });
    if (side === "top") {
      await input.locator("..").evaluate((node) => {
        Object.assign((node as HTMLElement).style, {
          position: "fixed",
          bottom: "8px",
          left: "700px",
          zIndex: "100",
        });
      });
    }
    await input.fill("Con");
    const popup = page.locator(".reference-popup-slide");
    await expect(popup).toHaveAttribute("data-side", side);
    const result = await popup.evaluate((node) => {
      const animation = node.getAnimations()[0];
      if (!animation) throw new Error("Missing popup animation");
      animation.pause();
      const clip = node.parentElement;
      if (!clip) throw new Error("Missing popup mask");
      const frames = [0, 125, 250].map((time) => {
        animation.currentTime = time;
        const style = getComputedStyle(node);
        return {
          y: new DOMMatrixReadOnly(style.transform).f,
          scale: new DOMMatrixReadOnly(style.transform).a,
          top: clip.getBoundingClientRect().top,
          height: node.getBoundingClientRect().height,
        };
      });
      animation.finish();
      (
        node as HTMLElement & { entranceAnimation?: Animation }
      ).entranceAnimation = animation;
      return {
        frames,
        duration: animation.effect?.getTiming().duration,
        overflow: getComputedStyle(clip).overflow,
      };
    });
    expect(result.duration).toBe(250);
    expect(result.overflow).toBe("hidden");
    const [start, middle, end] = result.frames;
    expect(start.y).toBeCloseTo(
      ((side === "bottom" ? -1 : 1) * start.height) / 2,
      2,
    );
    expect(middle.y).toBeCloseTo(start.y * 0.25, 2);
    expect(end.y).toBe(0);
    for (const frame of result.frames) {
      expect(frame.scale).toBe(1);
      expect(frame.top).toBe(start.top);
    }
    await input.fill("Cons");
    expect(
      await popup.evaluate(
        (node) =>
          node.getAnimations()[0] ===
          (node as HTMLElement & { entranceAnimation?: Animation })
            .entranceAnimation,
      ),
    ).toBe(true);
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");
    await expect(input).toHaveValue("Consolas");
    await expect(popup).toHaveCount(0);
  });
}

test("Select and suggestions honor reduced motion and keyboard dismissal", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo/comboBox");
  const select = page.getByRole("combobox");
  await select.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator(".reference-select-popup")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".reference-select-popup")).toBeHidden();
  await expect(select).toBeFocused();
  await page.goto("/demo/autoSuggestBox");
  const input = page.getByRole("combobox", { name: "Choose a font" });
  await input.fill("Con");
  await expect(page.locator(".reference-popup-slide")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".reference-popup-slide")).toHaveCount(0);
  await expect(input).toBeFocused();
});

for (const side of ["bottom", "top"] as const) {
  test(`Select masks its slide when viewport collision places it on the ${side}`, async ({
    page,
  }) => {
    await page.goto("/demo/comboBox");
    const trigger = page.getByRole("combobox");
    await trigger.evaluate((node, side) => {
      Object.assign(node.style, {
        position: "fixed",
        left: "700px",
        zIndex: "100",
        ...(side === "top" ? { bottom: "8px" } : { top: "8px" }),
      });
    }, side);
    await trigger.click();
    const popup = page.locator(".reference-select-popup");
    await expect(popup).toHaveAttribute("data-side", side);
    const result = await popup.evaluate((node) => {
      const animation = node.getAnimations()[0];
      if (!animation) throw new Error("Missing popup animation");
      animation.pause();
      animation.currentTime = 0;
      const start = new DOMMatrixReadOnly(getComputedStyle(node).transform).f;
      const height = node.getBoundingClientRect().height;
      animation.finish();
      return {
        start,
        height,
        duration: animation.effect?.getTiming().duration,
      };
    });
    expect(result.duration).toBe(250);
    expect(result.start).toBeCloseTo(
      ((side === "bottom" ? -1 : 1) * result.height) / 2,
      2,
    );
    await page.getByRole("option", { name: "Green", exact: true }).click();
    await expect(trigger).toContainText("Green");
    await expect(popup).toBeHidden();
  });
}

test("Flyout is accessible from the sidebar and opens without a masked animation", async ({
  page,
}) => {
  await page.goto("/demo/popover");
  await page
    .getByRole("button", { name: "Dialogs & flyouts", exact: true })
    .click();
  const link = page.getByRole("link", { name: "Flyout", exact: true });
  await expect(link).toHaveAttribute("href", "/demo/popover");
  await expect(link).toHaveAttribute("aria-current", "page");
  const trigger = page
    .getByRole("button", { name: "Open flyout", exact: true })
    .first();
  await trigger.click();
  const popup = page.getByRole("dialog", { name: "Fluent flyout" });
  await expect(popup).toBeVisible();
  await expect(popup).toHaveCSS("animation-name", "none");
  await expect(page.locator(".reference-popup-clip")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(popup).toBeHidden();
  await expect(trigger).toBeFocused();
});
