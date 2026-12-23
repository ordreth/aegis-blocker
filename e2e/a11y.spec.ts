import { rmSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import type { Browser } from "./browser";
import known from "./known-violations.json" with { type: "json" };
import { launchForScreens, open, schemes, screens } from "./screens";

// Accessibility of every screen of the built extension. `pnpm build` first.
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
    test(`no serious accessibility violation: ${screen.name} (${scheme})`, async () => {
      const page = await open(browser.context, browser.extId, screen, scheme);
      const { violations } = await new AxeBuilder({ page }).analyze();
      // known-violations.json is a debt list: it only shrinks.
      const accepted = (known as Record<string, string[]>)[screen.name] ?? [];
      const serious = violations.filter(
        (violation) => ["serious", "critical"].includes(violation.impact ?? "") && !accepted.includes(violation.id),
      );
      expect(
        serious.map(
          (violation) =>
            `${violation.id}: ${violation.help} -> ${violation.nodes
              .slice(0, 3)
              .map((node) => node.target.join(" "))
              .join(" | ")}`,
        ),
      ).toEqual([]);
      await page.close();
    });
  }
}
