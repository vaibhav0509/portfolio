import { expect, test, type Page } from "@playwright/test";

const top = (page: Page, id: string) => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top));
const y = (page: Page) => page.evaluate(() => Math.round(scrollY));
const focused = (page: Page) => page.evaluate(() => document.activeElement?.id);

// The chat widget is a live third-party script; these tests are about the site itself.
test.beforeEach(async ({ page }) => {
  await page.route("**/widget.js", (r) => r.abort());
});

async function arrived(page: Page, id: string) {
  await expect.poll(() => focused(page), { timeout: 3000 }).toBe(`${id}-title`);
  expect(Math.abs(await top(page, id))).toBeLessThanOrEqual(1);
  await expect(page.locator(`#${id}-title`)).toBeInViewport();
}

for (const [name, id] of [["See my work", "work"], ["Get in touch", "contact"]] as const) {
  test(`"${name}" travels to #${id}, updates the URL and moves focus`, async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name }).click();
    await arrived(page, id);
    expect(new URL(page.url()).hash).toBe(`#${id}`);
  });
}

test("every header and footer link reaches its section", async ({ page }) => {
  await page.goto("/");
  for (const id of ["work", "experience", "lab", "about", "contact"]) {
    await page.getByRole("navigation", { name: "Main" }).locator(`a[href="/#${id}"]`).first().click();
    await arrived(page, id);
    await expect(page.locator(`header a[href="/#${id}"]`).first()).toHaveAttribute("aria-current", "location");
  }
  await page.getByRole("link", { name: "Back to top" }).click();
  await arrived(page, "top");
});

test("the trip starts at once, never goes backwards and takes longer for longer distances", async ({ page }) => {
  await page.goto("/");
  const trace = (id: string) =>
    page.evaluate(async (id) => {
      scrollTo({ top: 0, behavior: "instant" });
      const samples: [number, number][] = [];
      const start = performance.now();
      document.querySelector<HTMLAnchorElement>(`main a[href="#${id}"]`)!.click();
      while (document.activeElement?.id !== `${id}-title` && performance.now() - start < 3000) {
        await new Promise(requestAnimationFrame);
        samples.push([performance.now() - start, scrollY]);
      }
      return samples;
    }, id);
  const work = await trace("work");
  const contact = await trace("contact");
  for (const s of [work, contact]) {
    expect(s.find(([, y]) => y > 0)![0]).toBeLessThan(120);
    expect(s.every(([, y], i) => i === 0 || y >= s[i - 1][1])).toBe(true);
    expect(s.at(-1)![0]).toBeLessThan(1200);
  }
  expect(contact.at(-1)![0]).toBeGreaterThan(work.at(-1)![0] + 100);
});

test("works from the keyboard", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See my work" }).focus();
  await page.keyboard.press("Enter");
  await arrived(page, "work");
  // Tabbing carries on from the section, not from the top of the page.
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("#work"))).toBe(true);
});

for (const [how, act] of [
  ["wheel", (p: Page) => p.mouse.wheel(0, -40)],
  ["Escape", (p: Page) => p.keyboard.press("Escape")],
  ["another script scrolling", (p: Page) => p.evaluate(() => scrollBy({ top: -200, behavior: "instant" }))],
] as const) {
  test(`${how} hands control back to the visitor`, async ({ page }) => {
    await page.goto("/");
    await page.mouse.move(700, 450);
    await page.getByRole("link", { name: "Get in touch" }).evaluate((a: HTMLElement) => a.click());
    await page.waitForFunction(() => scrollY > 300);
    await act(page);
    await page.waitForTimeout(1200);
    expect(await top(page, "contact")).toBeGreaterThan(300);
    expect(await focused(page)).not.toBe("contact-title");
  });
}

test("a second click mid-trip changes course, and repeated clicks are harmless", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(async () => {
    const click = (id: string) => document.querySelector<HTMLAnchorElement>(`main a[href="#${id}"]`)!.click();
    click("contact");
    await new Promise((r) => setTimeout(r, 200));
    click("work");
    click("work");
  });
  await arrived(page, "work");
});

test("Back returns to where the visitor was, Forward goes to the section again", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => scrollTo({ top: 120, behavior: "instant" }));
  await page.getByRole("link", { name: "See my work" }).click();
  await arrived(page, "work");
  await page.goBack();
  await expect.poll(() => y(page)).toBe(120);
  await page.goForward();
  await expect.poll(async () => Math.abs(await top(page, "work"))).toBeLessThanOrEqual(1);
});

for (const id of ["work", "contact"]) {
  test(`opening /#${id} directly lands on the section`, async ({ page }) => {
    await page.goto(`/#${id}`);
    await expect(page.getByRole("button", { name: "reset →" })).toBeAttached(); // the lazy editor has loaded
    await expect.poll(async () => Math.abs(await top(page, id))).toBeLessThanOrEqual(1);
  });
}

test("a missing target and a new-tab click are left to the browser", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => {
    const a = Object.assign(document.createElement("a"), { href: "#nowhere", textContent: "x", id: "ghost" });
    document.body.append(a);
    a.click();
  });
  expect(new URL(page.url()).hash).toBe("#nowhere");
  const opened = context.waitForEvent("page");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.getByRole("link", { name: "See my work" }).click({ modifiers: ["ControlOrMeta"] });
  await opened;
  expect(await y(page)).toBe(0);
});

test("lets a Journey Agent walkthrough do the scrolling, and helps when it doesn't", async ({ page }) => {
  await page.goto("/");
  // Like the widget: on the visitor's click it scrolls its next element to the middle, before our handler runs.
  await page.evaluate(() => {
    sessionStorage.setItem("journey-agent:progress", "{}");
    const next = [...document.querySelectorAll("h3")].find((h) => h.textContent === "Journey Agent")!;
    document.addEventListener("click", () => next.scrollIntoView({ block: "center", behavior: "smooth" }), { capture: true, once: true });
  });
  await page.getByRole("link", { name: "See my work" }).click();
  const heading = page.getByRole("heading", { name: "Journey Agent", exact: true });
  await expect(heading).toBeInViewport({ timeout: 4000 });
  await page.waitForTimeout(500);
  await expect(heading).toBeInViewport();
  expect(new URL(page.url()).hash).toBe("#work");

  await page.evaluate(() => document.querySelector<HTMLAnchorElement>('main a[href="#contact"]')!.click());
  await arrived(page, "contact");
});

test.describe("reduced motion", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });
  test("jumps straight there, hides nothing and keeps the video still", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".pre")).toHaveCount(0);
    const after = await page.evaluate(() => {
      document.querySelector<HTMLAnchorElement>('main a[href="#contact"]')!.click();
      return Math.round(document.querySelector("#contact")!.getBoundingClientRect().top);
    });
    expect(Math.abs(after)).toBeLessThanOrEqual(1);
    await arrived(page, "contact");
    await page.locator("video").scrollIntoViewIfNeeded();
    expect(await page.locator("video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("content is visible and links work", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "ChaosKraken", exact: true })).toHaveCSS("opacity", "1");
    await page.getByRole("link", { name: "Get in touch" }).click();
    await expect(page.locator("#contact-title")).toBeInViewport();
  });
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test("menu opens, closes with Escape, and navigates", async ({ page }) => {
    await page.goto("/");
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.click();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeFocused();
    await menu.click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Contact" }).click();
    await arrived(page, "contact");
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });
});

test("editor: add, reorder by keyboard and by drag, delete, keep the draft, reset", async ({ page }) => {
  await page.goto("/#lab");
  const order = () => page.getByRole("group", { name: "Email draft" }).locator("li p").allTextContents();
  await page.getByRole("button", { name: "Divider", exact: true }).click();
  await expect.poll(order).toEqual(["heading", "text", "button", "divider"]);

  const up = page.getByRole("button", { name: /^Move up: divider/ });
  await up.focus();
  await page.keyboard.press("Enter");
  await expect.poll(order).toEqual(["heading", "text", "divider", "button"]);
  await expect(up).toBeFocused();

  await page.waitForTimeout(500); // let the reorder spring settle before measuring
  const handle = (await page.locator("li .cursor-grab").first().boundingBox())!;
  await page.mouse.move(handle.x + 10, handle.y + 20);
  await page.mouse.down();
  await page.mouse.move(handle.x + 10, handle.y + 150, { steps: 15 });
  await page.mouse.up();
  await expect.poll(order).toEqual(["text", "heading", "divider", "button"]);

  await page.getByRole("button", { name: /^Delete: text/ }).click();
  await expect.poll(order).toEqual(["heading", "divider", "button"]);
  await page.reload();
  await expect.poll(order).toEqual(["heading", "divider", "button"]);
  await page.getByRole("button", { name: "reset →" }).click();
  await expect.poll(order).toEqual(["heading", "text", "button"]);
});

test("ChaosKraken views switch and every image loads", async ({ page }) => {
  await page.goto("/#work");
  for (const name of ["Office", "Mission Control", "Hive"]) {
    await page.getByRole("button", { name, exact: true }).click();
    await expect.poll(() => page.locator("figure img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
  }
});

test("the walkthrough button explains itself when the assistant is unavailable", async ({ page }) => {
  await page.goto("/");
  // Loaded but refused by its server: the script is there, its element is not.
  await page.evaluate(() => { window.JourneyAgent = { startJourney() {} }; });
  await page.getByRole("button", { name: "Try a walkthrough on this page" }).click();
  await expect(page.getByText("The assistant isn't available here")).toBeVisible();
});
