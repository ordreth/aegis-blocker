/** The screens of the loaded extension, shared by the accessibility and screenshot tests. */
import { type BrowserContext, expect, type Page } from "@playwright/test";
import { api, type Browser, launch } from "./browser";

const tabs = ["rules", "packs", "blockpage", "security", "settings", "about"];
const desktop = { width: 1280, height: 800 };

// Add each new screen here.
export const screens = [
  { name: "popup", path: "popup.html", viewport: { width: 420, height: 600 } },
  ...tabs.map((tab) => ({ name: tab, path: `options.html#${tab}`, viewport: desktop })),
  { name: "blocked", path: "blocked.html", viewport: desktop },
];

export const schemes = ["light", "dark"] as const;

/**
 * A fresh profile is always dark and draws one of several quotes: "system" lets each test pick the
 * scheme, and a fixed quote keeps the screenshots stable.
 */
export async function launchForScreens(): Promise<Browser> {
  const browser = await launch();
  const page = await browser.context.newPage();
  await page.goto(`chrome-extension://${browser.extId}/popup.html`);
  expect(await api(page, { t: "settings.set", patch: { theme: "system" } })).toMatchObject({ ok: true });
  const { data } = await api<{ blockPage: object }>(page, { t: "state" });
  const config = { ...data?.blockPage, rotateQuotes: false };
  expect(await api(page, { t: "blockpage.set", config })).toMatchObject({ ok: true });
  await page.close();
  return browser;
}

export async function open(
  context: BrowserContext,
  extId: string,
  screen: (typeof screens)[number],
  colorScheme: (typeof schemes)[number],
): Promise<Page> {
  const page = await context.newPage();
  await page.setViewportSize(screen.viewport);
  await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
  // Colors are measured at rest: a theme change still fading in reads as low contrast.
  await page.addInitScript(() => {
    const still = new CSSStyleSheet();
    still.replaceSync("*, *::before, *::after { transition: none !important; animation: none !important; }");
    document.adoptedStyleSheets = [still];
  });
  await page.goto(`chrome-extension://${extId}/${screen.path}`);
  await expect(page.locator("main").first()).toBeVisible();
  // The pages switch to the saved theme after their first paint, and colors are measured once settled.
  if (screen.name !== "blocked") {
    await expect
      .poll(() => page.evaluate(() => document.documentElement.classList.contains("dark")))
      .toBe(colorScheme === "dark");
  }
  await page.evaluate(() => document.fonts.ready);
  return page;
}
