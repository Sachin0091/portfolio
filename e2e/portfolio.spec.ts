import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("hero names the role and offers both actions", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/SOC analyst/);
  await expect(page.getByRole("link", { name: /See my projects/ })).toBeVisible();
  const resume = page.getByRole("link", { name: "Download résumé" }).first();
  await expect(resume).toHaveAttribute("href", "/Sachin_Gautam_Resume.pdf");
  const res = await page.request.get("/Sachin_Gautam_Resume.pdf");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("featured projects link to GitHub and smaller projects reveal on click", async ({ page }) => {
  const section = page.locator("#projects");
  const featured = section.locator(".project-card");
  await expect(featured).toHaveCount(4);
  await expect(section.getByRole("link", { name: "MAC SIEM on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Sachin0091/mac-siem",
  );

  const small = section.locator("#smaller-projects");
  await expect(small).toBeHidden();
  const toggle = section.getByRole("button", { name: /smaller projects/ });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(small).toBeVisible();
  await expect(small.locator(".small-card")).toHaveCount(11);
  for (const a of await small.locator("a").all()) {
    await expect(a).toHaveAttribute("href", /^https:\/\/github\.com\//);
    await expect(a).toHaveAttribute("rel", /noopener/);
  }
  await toggle.click();
  await expect(small).toBeHidden();
});

test("all sections render with headings in order", async ({ page }) => {
  for (const id of ["projects", "experience", "skills", "certifications", "contact"]) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
  }
  const levels = await page.$$eval("h1,h2,h3", (els) => els.map((e) => Number(e.tagName[1])));
  expect(levels[0]).toBe(1);
  for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
});

test("no horizontal overflow and no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.reload();
  await page.waitForLoadState("networkidle");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("images have alt text and interactive targets are at least 44px", async ({ page }) => {
  for (const img of await page.locator("img").all()) {
    expect((await img.getAttribute("alt"))?.length).toBeGreaterThan(0);
  }
  const small = await page.$$eval("a:not(.card-link), button", (els) =>
    els
      .filter((e) => {
        const r = e.getBoundingClientRect();
        const s = getComputedStyle(e);
        return r.width > 0 && s.visibility !== "hidden" && !e.closest("p");
      })
      .filter((e) => e.getBoundingClientRect().height < 44)
      .map((e) => `${e.tagName} ${e.textContent?.trim() || e.getAttribute("aria-label")}`),
  );
  expect(small).toEqual([]);
});

test("skip link is the first tab stop", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Skip to content");
});

test("mobile menu opens, closes with Escape, and reports its state", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  const btn = page.getByRole("button", { name: "Open menu" });
  await btn.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#site-nav")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
});

test("security headers are set", async ({ page }) => {
  const res = await page.request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["x-content-type-options"]).toBe("nosniff");
});

test("SEO: title, description, canonical, Open Graph and valid JSON-LD", async ({ page }) => {
  await expect(page).toHaveTitle(/Sachin Gautam/);
  const meta = (sel: string) => page.locator(sel).first().getAttribute("content");
  expect((await meta('meta[name="description"]'))?.length).toBeGreaterThan(80);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://sachin01.com.np");
  expect(await meta('meta[property="og:title"]')).toContain("Sachin Gautam");
  expect(await meta('meta[property="og:image"]')).toContain("opengraph-image");
  expect(await meta('meta[name="twitter:card"]')).toBe("summary_large_image");
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}");
  const types = ld["@graph"].map((n: { "@type": string }) => n["@type"]);
  expect(types).toEqual(expect.arrayContaining(["ProfilePage", "Person", "WebSite"]));
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("SEO: robots, sitemap, manifest and OG image are served", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: https://sachin01.com.np/sitemap.xml");
  const sitemap = await request.get("/sitemap.xml");
  expect(await sitemap.text()).toContain("<loc>https://sachin01.com.np</loc>");
  expect((await request.get("/manifest.webmanifest")).ok()).toBeTruthy();
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toContain("image/png");
});

test("security: hardened headers and safe external links", async ({ page }) => {
  const res = await page.request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["content-security-policy"]).toContain("object-src 'none'");
  expect(h["strict-transport-security"]).toContain("max-age=31536000");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(h["cross-origin-opener-policy"]).toBe("same-origin");
  expect(h["permissions-policy"]).toContain("camera=()");
  expect(h["x-powered-by"]).toBeUndefined();
  for (const a of await page.locator('a[target="_blank"]').all()) {
    await expect(a).toHaveAttribute("rel", /noopener/);
    await expect(a).toHaveAttribute("href", /^https:\/\//);
  }
  // No third-party requests: everything (fonts included) is self-hosted.
  const external: string[] = [];
  page.on("request", (r) => {
    const u = new URL(r.url());
    if (!["localhost", "127.0.0.1"].includes(u.hostname) && u.protocol.startsWith("http")) external.push(r.url());
  });
  await page.reload();
  await page.waitForLoadState("networkidle");
  expect(external).toEqual([]);
});

test("reduced motion: content is visible without animation", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto("/");
  await page.locator("#certifications").scrollIntoViewIfNeeded();
  const opacity = await page.locator("#certifications .section-head").evaluate((e) => getComputedStyle(e).opacity);
  expect(opacity).toBe("1");
  await ctx.close();
});
