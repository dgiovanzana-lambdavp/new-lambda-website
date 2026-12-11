/**
 * End-to-end PostHog instrumentation check (blog founder CTAs + founder funnel).
 *
 * Run against local `next start` or Railway staging:
 *   VERIFY_BASE=https://lambda-website-staging-staging.up.railway.app node scripts/verify-posthog-e2e.mjs
 *
 * For local runs, start the app with NEXT_PUBLIC_POSTHOG_KEY set (see verify-blog-posthog.mjs).
 */
import { chromium } from "playwright";
import zlib from "zlib";

const BASE = process.env.VERIFY_BASE || "http://localhost:3010";
const SLUG =
  process.env.VERIFY_BLOG_SLUG ||
  "government-contract-financing-for-software-companies";
const RUN_TAG = process.env.VERIFY_RUN_TAG || `e2e-${Date.now()}`;
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const bodies = [];

function decode(req) {
  const buf = req.postDataBuffer();
  if (!buf) {
    return req.postData() || "";
  }
  try {
    return zlib.gunzipSync(buf).toString("utf8");
  } catch {
    const text = buf.toString("utf8");
    if (text.startsWith("data=")) {
      try {
        return Buffer.from(decodeURIComponent(text.slice(5)), "base64").toString(
          "utf8",
        );
      } catch {
        return text;
      }
    }
    if (
      req.url().includes("compression=base64") &&
      /^[A-Za-z0-9+/=\s]+$/.test(text.slice(0, 40))
    ) {
      try {
        const raw = Buffer.from(text, "base64");
        try {
          return zlib.gunzipSync(raw).toString("utf8");
        } catch {
          return raw.toString("utf8");
        }
      } catch {
        return text;
      }
    }
    return text;
  }
}

function ingest(req) {
  const url = req.url();
  if (!url.includes("posthog.com")) return;
  if (!/\/e\/|\/batch|\/i\/v0/.test(url)) return;
  const body = decode(req);
  if (body) bodies.push(body);
}

const browser = await chromium.launch({
  headless: true,
  args: ["--disable-blink-features=AutomationControlled"],
});
const context = await browser.newContext({
  userAgent: UA,
  viewport: { width: 1280, height: 900 },
});
await context.addInitScript(() => {
  Object.defineProperty(navigator, "webdriver", { get: () => undefined });
  Object.defineProperty(navigator, "userAgentData", {
    get: () => ({
      brands: [
        { brand: "Chromium", version: "120" },
        { brand: "Google Chrome", version: "120" },
      ],
      mobile: false,
      platform: "macOS",
      getHighEntropyValues: async () => ({}),
    }),
  });
});
const page = await context.newPage();
page.on("request", ingest);

await page.goto(`${BASE}/blog/${SLUG}`, { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

const topCta = page.locator(".blog-founder-cta--top .blog-founder-cta__btn").first();
await topCta.click();
await page.waitForTimeout(800);
await page.goBack({ waitUntil: "networkidle" });
await page.waitForTimeout(800);

await page.locator(".blog-founder-cta--bottom .blog-founder-cta__btn").first().click();
await page.waitForTimeout(800);

await page.goto(`${BASE}/contact/founder?resetProgress=1&verify_tag=${RUN_TAG}`, {
  waitUntil: "networkidle",
});
await page.waitForTimeout(1200);

await page.getByRole("radio", { name: "GovTech" }).click();
await page.waitForTimeout(400);

await page.getByRole("radio", { name: "$3M - $10M" }).click();
await page.waitForTimeout(400);

await page.getByLabel("First name").fill("Verify");
await page.getByLabel("Last name").fill(RUN_TAG);
await page.getByLabel("Email").fill(`verify+${RUN_TAG}@example.invalid`);
await page.waitForTimeout(600);

await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
await page.waitForTimeout(1200);

const all = bodies.join("\n");
const checks = {
  ingest_requests: bodies.length > 0,
  blog_cta_top:
    all.includes('"blog_cta_click"') &&
    all.includes('"position":"top"') &&
    all.includes('"cta":"form"'),
  blog_cta_bottom:
    all.includes('"blog_cta_click"') &&
    all.includes('"position":"bottom"') &&
    all.includes('"cta":"form"'),
  funnel_view: all.includes('"funnel_view"'),
  funnel_start: all.includes('"funnel_start"'),
  no_legacy_blog_cta_clicked: !all.includes('"blog_cta_clicked"'),
};

const eventNames = [
  ...all.matchAll(/"event"\s*:\s*"([^"]+)"/g),
].map((m) => m[1]);
const unique = [...new Set(eventNames)];

console.log(
  JSON.stringify(
    { base: BASE, runTag: RUN_TAG, bodyCount: bodies.length, uniqueEvents: unique, checks },
    null,
    2,
  ),
);

const failed = Object.entries(checks).filter(([, v]) => !v);
await browser.close();
if (failed.length) {
  console.error("FAILED", failed.map(([k]) => k));
  process.exit(1);
}
console.log("ALL CHECKS PASSED");