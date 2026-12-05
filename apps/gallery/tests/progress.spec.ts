import { expect, test } from "@playwright/test";

test("progress sidebar entries navigate and determinate values follow keyboard input", async ({
  page,
}) => {
  await page.goto("/demo/progressBar");
  await page
    .getByRole("button", { name: "Status & info", exact: true })
    .click();
  const navigation = page.getByRole("navigation");
  await navigation
    .getByRole("link", { name: "ProgressRing", exact: true })
    .click();
  const ring = page.getByRole("progressbar", {
    name: "Determinate progress example",
    exact: true,
  });
  await expect(ring).toHaveAttribute("aria-valuenow", "0");
  const ringInput = page.getByRole("textbox", {
    name: "Progress amount",
    exact: true,
  });
  await ringInput.fill("100");
  await ringInput.press("Tab");
  await expect(ring).toHaveAttribute("aria-valuenow", "100");
  await ringInput.fill("0");
  await ringInput.press("Tab");
  await expect(ring).toHaveAttribute("aria-valuenow", "0");
  await expect(ring.locator("[data-slot=progress-arc]")).toHaveAttribute(
    "opacity",
    "0",
  );
  await navigation
    .getByRole("link", { name: "ProgressBar", exact: true })
    .click();
  const bar = page.getByRole("progressbar", {
    name: "Determinate progress example",
    exact: true,
  });
  await expect(bar).toHaveAttribute("aria-valuenow", "0");
  const input = page.getByRole("textbox", { name: "Progress", exact: true });
  await input.fill("100");
  await input.press("Tab");
  await expect(bar).toHaveAttribute("aria-valuenow", "100");
  await expect
    .poll(() =>
      bar.evaluate((node) => {
        const indicator = node.querySelector(
          '[data-slot="progress-indicator"]',
        );
        return indicator
          ? Math.round(
              (indicator.getBoundingClientRect().width /
                node.getBoundingClientRect().width) *
                100,
            )
          : 0;
      }),
    )
    .toBe(100);
});

test("bar animations use Microsoft timing and honor reduced motion", async ({
  page,
}) => {
  await page.goto("/demo/progressBar");
  const working = page.getByRole("progressbar", {
    name: "Indeterminate progress example",
    exact: true,
  });
  await expect(working).not.toHaveAttribute("aria-valuenow");
  const segments = working.locator("[data-slot=progress-segment]");
  await expect(segments).toHaveCount(2);
  await expect(segments.first()).toHaveCSS("animation-duration", "2s");
  const midpoint = await segments.last().evaluate((node) => {
    const animation = node.getAnimations()[0];
    animation.pause();
    animation.currentTime = 750;
    return getComputedStyle(node).transform;
  });
  expect(midpoint).not.toBe("none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(segments.first()).toHaveCSS("animation-name", "none");
  await expect(segments.last()).toHaveCSS("visibility", "hidden");
  await page.getByRole("radio", { name: "Paused", exact: true }).click();
  await expect(working).toHaveAttribute("data-state", "paused");
  await expect(segments).toHaveCount(0);
  await page.getByRole("radio", { name: "Error", exact: true }).click();
  await expect(working).toHaveAttribute("data-state", "error");
  await page.getByRole("radio", { name: "Running", exact: true }).click();
  await expect(working).toHaveAttribute("data-state", "normal");
  await expect(segments).toHaveCount(2);
});

test("ring animation stops when inactive or reduced motion is requested", async ({
  page,
}) => {
  await page.goto("/demo/progressRing");
  const ring = page.getByRole("progressbar", {
    name: "Indeterminate progress example",
    exact: true,
  });
  await expect(ring).not.toHaveAttribute("aria-valuenow");
  await expect(ring.locator("g")).toHaveCSS("animation-duration", "2s");
  await expect(ring.locator("[data-slot=progress-arc]")).toHaveCSS(
    "animation-duration",
    "2s",
  );
  await ring.locator("[data-slot=progress-arc]").evaluate((node) => {
    const animation = node.getAnimations()[0];
    animation.pause();
    animation.currentTime = 1000;
  });
  await expect(ring.locator("[data-slot=progress-arc]")).toHaveCSS(
    "stroke-dasharray",
    /^50(?:px)?, 100(?:px)?$/,
  );
  await page
    .getByRole("switch", { name: "Progress Options", exact: true })
    .click();
  await expect(
    page.getByRole("progressbar", {
      name: "Indeterminate progress example",
      exact: true,
    }),
  ).toHaveCount(0);
  const inactive = page.locator(
    '[data-slot="progress-ring"][data-active="false"]',
  );
  await expect(inactive.locator("g")).toHaveCSS("animation-name", "none");
  await page
    .getByRole("switch", { name: "Progress Options", exact: true })
    .click();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ring.locator("g")).toHaveCSS("animation-name", "none");
  await expect(ring.locator("[data-slot=progress-arc]")).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("ring examples use Gallery sizing and independent background options", async ({
  page,
}) => {
  await page.goto("/demo/progressRing");
  const rings = page.getByRole("progressbar");
  await expect(rings).toHaveCount(2);
  for (const ring of await rings.all()) {
    await expect(ring).toHaveCSS("width", "60px");
    await expect(ring).toHaveCSS("height", "60px");
  }
  const backgrounds = page.getByRole("combobox", {
    name: "Background color",
    exact: true,
  });
  await backgrounds.first().click();
  await page.getByRole("option", { name: "LightGray", exact: true }).click();
  await expect(rings.first()).toHaveCSS(
    "background-color",
    "rgb(211, 211, 211)",
  );
  await expect(rings.last()).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await backgrounds.last().click();
  await page.getByRole("option", { name: "LightGray", exact: true }).click();
  await expect(rings.last()).toHaveCSS(
    "background-color",
    "rgb(211, 211, 211)",
  );
  await backgrounds.first().click();
  await page.getByRole("option", { name: "Transparent", exact: true }).click();
  await expect(rings.first()).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(rings.last()).toHaveCSS(
    "background-color",
    "rgb(211, 211, 211)",
  );
});

test("restarting an indeterminate ring does not retain a dash transition", async ({
  page,
}) => {
  await page.goto("/demo/progressRing");
  const ring = page.locator('[data-slot="progress-ring"]').first();
  const arc = ring.locator('[data-slot="progress-arc"]');
  const toggle = page.getByRole("switch", {
    name: "Progress Options",
    exact: true,
  });
  for (const time of [750, 1950]) {
    await arc.evaluate((node, time) => {
      const animation = node.getAnimations()[0];
      animation.pause();
      animation.currentTime = time;
    }, time);
    await toggle.click();
    await expect(ring).toHaveAttribute("data-active", "false");
    await expect(arc).toHaveCSS("transition-duration", "0s");
    await toggle.click();
    await expect(ring).toHaveAttribute("data-active", "true");
    const animationState = await arc.evaluate((node) => {
      const animations = node.getAnimations();
      const animation = animations.find((item) => item instanceof CSSAnimation);
      if (!animation) throw new Error("Ring animation did not restart");
      animation.pause();
      animation.currentTime = 0;
      return {
        transitions: animations.filter((item) => item instanceof CSSTransition)
          .length,
        dash: getComputedStyle(node).strokeDasharray,
        offset: getComputedStyle(node).strokeDashoffset,
      };
    });
    expect(animationState.transitions).toBe(0);
    expect(animationState.dash).toMatch(/^0\.01(?:px)?, 100(?:px)?$/);
    expect(animationState.offset).toMatch(/^0(?:px)?$/);
  }
});
