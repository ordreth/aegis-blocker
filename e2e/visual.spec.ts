import { rmSync } from "node:fs";
import { expect, test } from "@playwright/test";
import type { Browser } from "./browser";
import { launchForScreens, open, schemes, screens } from "./screens";

// Baselines are made and compared in the dev shell. For a wanted change:
// `pnpm build && pnpm test:visual --update-snapshots`, and look at the images before committing them.
let browser: Browser;

test.beforeAll(async () => {
  browser = await launchForScreens();
});

test.afterAll(async () => {
  await browser?.context.close();
  if (browser) rmSync(browser.profile, { recursive: true, force: true });
});

for (const screen of screens) {
  for (const scheme of schemes) {
    test(`${screen.name}, ${scheme}`, async () => {
      const page = await open(browser.context, browser.extId, screen, scheme);
      await expect(page).toHaveScreenshot(`${screen.name}-${scheme}.png`);
      await page.close();
    });
  }
}
