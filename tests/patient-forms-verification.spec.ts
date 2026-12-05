import { expect, isClinicMapRequest, test } from "./map-fixture";

for (const width of [393, 1728]) {
  test(`Patient Forms accessibility and browser health at ${width}px`, async ({
    page,
    baseURL,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const issues: string[] = [];
    page.on("pageerror", (error) => issues.push(`page: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") issues.push(`console: ${message.text()}`);
    });
    page.on("request", (request) => {
      if (
        new URL(request.url()).origin !== new URL(baseURL!).origin &&
        !isClinicMapRequest(request)
      )
        issues.push(`external: ${request.url()}`);
    });
    page.on("requestfailed", (request) =>
      issues.push(`failed: ${request.url()}`),
    );
    page.on("response", (response) => {
      if (response.status() >= 400)
        issues.push(`HTTP ${response.status()}: ${response.url()}`);
    });
    await page.goto("/patient-forms/");
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator("main img")
      .evaluateAll((images) =>
        Promise.all(
          images.map((image) => (image as HTMLImageElement).decode()),
        ),
      );
    expect(
      await page.evaluate(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
      ),
    ).toBe(true);
    const animations = await page
      .locator("main")
      .evaluate(
        (main) =>
          main
            .getAnimations({ subtree: true })
            .filter((animation) => animation.playState === "running").length,
      );
    expect(animations).toBe(0);
    const contrast = await page.locator("main").evaluate((main) => {
      const rgb = (value: string) =>
        value
          .match(/[\d.]+/g)!
          .slice(0, 3)
          .map(Number);
      const luminance = (color: number[]) =>
        color
          .map((v) => {
            const x = v / 255;
            return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
          })
          .reduce(
            (sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i],
            0,
          );
      return Array.from(
        main.querySelectorAll("h1, h1 span, h2, p, a, button, button span"),
      )
        .filter((element) => {
          const style = getComputedStyle(element);
          return (
            element.getBoundingClientRect().width > 0 &&
            style.visibility !== "hidden" &&
            !element.closest(":disabled")
          );
        })
        .filter((element) =>
          Array.from(element.childNodes).some(
            (node) =>
              node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
          ),
        )
        .map((element) => {
          const style = getComputedStyle(element);
          let background: Element | null = element;
          while (
            background &&
            (getComputedStyle(background).backgroundColor ===
              "rgba(0, 0, 0, 0)" ||
              getComputedStyle(background).backgroundColor === "transparent")
          )
            background = background.parentElement;
          const fg = luminance(rgb(style.color));
          const bg = luminance(
            rgb(
              background
                ? getComputedStyle(background).backgroundColor
                : "rgb(255,255,255)",
            ),
          );
          const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
          const large =
            parseFloat(style.fontSize) >= 24 ||
            (parseFloat(style.fontSize) >= 18.66 &&
              parseInt(style.fontWeight, 10) >= 700);
          return {
            text: element.textContent?.trim().slice(0, 65),
            ratio,
            minimum: large ? 3 : 4.5,
          };
        });
    });
    expect(contrast.filter((entry) => entry.ratio < entry.minimum)).toEqual([]);
    await page.keyboard.press("Tab");
    await expect(
      page.getByRole("link", { name: "Skip to content" }),
    ).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();
    const documents = page.getByRole("list", { name: "Patient documents" });
    const links = await documents.getByRole("link").all();
    expect(links).toHaveLength(3);
    for (const link of links) {
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
      await expect(link).toHaveCSS("outline-style", "solid");
      await expect(link).toHaveCSS("text-decoration-line", "underline");
    }
    const call = page.getByRole("link", { name: "Call for other details." });
    await page.keyboard.press("Tab");
    await expect(call).toBeFocused();
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus-visible");
    await expect(focused).toHaveCount(1);
    const focusStyle = await focused.evaluate((element) => {
      const s = getComputedStyle(element);
      return {
        outline: s.outlineStyle,
        width: parseFloat(s.outlineWidth),
        shadow: s.boxShadow,
      };
    });
    expect(focusStyle.outline !== "none" && focusStyle.width >= 2).toBe(true);
    await expect(documents.locator("button:disabled")).toHaveCount(2);
    expect(issues).toEqual([]);
    console.log(JSON.stringify({ width, contrast, focusStyle, issues }));
  });
}
