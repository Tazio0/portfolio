import { test, expect, chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function enterPortfolio(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(
    () => window.__portfolioDiagnostics?.().runtime === 'ready',
    null,
    { timeout: 60_000 },
  );
  await page.waitForFunction(
    () => document.getElementById('opening-flight')?.hidden === true,
    null,
    { timeout: 15_000 },
  );
}

test('portfolio boots, exposes all sections and keeps its contact routes', async ({ page }) => {
  await enterPortfolio(page);
  await expect(page.locator('#stage canvas')).toHaveCount(1);
  await expect(page.locator('#project-grid .project')).toHaveCount(6);
  await expect(page.locator('#about')).toHaveCount(1);
  await expect(page.locator('#photography')).toHaveCount(1);
  await expect(page.locator('#contact a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:petersentazio@gmail.com');
  await expect(page.locator('#contact a[href*="linkedin.com"]')).toHaveCount(1);
  await expect(page.locator('#contact a[href*="github.com"]')).toHaveCount(1);
  const diagnostics = await page.evaluate(() => window.__portfolioDiagnostics?.());
  expect(diagnostics?.runtime).toBe('ready');
  expect(diagnostics?.legacyScene).toBe('lazy-bundled-module');
  const keyboard = await page.evaluate(() => window.__keyboardState?.());
  expect(keyboard?.boardVisible).toBe(true);
  expect(keyboard?.targetFps).toBe(60);
  expect(keyboard?.materialTargetFps).toBeGreaterThanOrEqual(24);
  expect(keyboard?.materialTargetFps).toBeLessThanOrEqual(30);
  expect(keyboard?.boardInternalsVisible).toBe(false);
  expect(keyboard?.inactiveSwitchPartGroups).toBe(0);
});

test('first visit defaults to light even with a dark system preference', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await enterPortfolio(page);
  await expect(page.locator('body')).not.toHaveClass(/dark-mode/);
  await expect(page.locator('#theme-toggle')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#theme-toggle').click();
  await expect(page.locator('body')).toHaveClass(/dark-mode/);
  await page.reload();
  await expect(page.locator('body')).toHaveClass(/dark-mode/, { timeout: 60_000 });
});

test('light and dark themes switch without losing project colours', async ({ page }) => {
  await enterPortfolio(page);
  const toggle = page.locator('#theme-toggle');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('body')).toHaveClass(/dark-mode/);
  expect((await page.evaluate(() => window.__keyboardState?.()))?.capColor).toBe('ffffff');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('body')).not.toHaveClass(/dark-mode/);
});

test('project keys open and close their full-screen article', async ({ page }) => {
  await enterPortfolio(page);
  await page.locator('#gallery').scrollIntoViewIfNeeded();
  const lineage = page.locator('#copy-KeyL');
  await expect(lineage).toHaveClass(/shown/, { timeout: 15_000 });
  await lineage.click();
  await expect(page.locator('#domain')).toBeVisible();
  await expect(page.locator('#article-content')).toContainText('Lineage');
  await expect.poll(() => page.evaluate(() => window.__keyboardState?.().activeSwitchPartsVisible)).toBe(true);
  await expect.poll(() => page.evaluate(() => window.__keyboardState?.().inactiveSwitchPartGroups)).toBe(0);
  await page.waitForFunction(() => parseFloat(document.getElementById('domain')?.style.getPropertyValue('--reveal') || '0') >= 145, null, { timeout: 10_000 });
  await page.locator('#close').click();
  await expect(page.locator('#domain')).toBeHidden();
  expect((await page.evaluate(() => window.__keyboardState?.()))?.inactiveSwitchPartGroups).toBe(0);
});

test('the Konami sequence opens the Meow overlay and its close control works', async ({ page }) => {
  await enterPortfolio(page);
  for (const key of ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']) {
    await page.keyboard.press(key);
  }
  await expect(page.locator('#meow-takeover')).toBeVisible();
  await page.locator('#meow-x').click();
  await expect(page.locator('#meow-takeover')).toBeHidden();
});

test('keyboard orbit responds to pointer dragging', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'Desktop pointer-orbit check.');
  await enterPortfolio(page);
  const before = await page.evaluate(() => window.__keyboardState?.());
  expect(before?.webgl).toBe(true);
  const canvas = page.locator('#stage canvas');
  const bounds = await canvas.boundingBox();
  expect(bounds).not.toBeNull();
  const x = bounds.x + bounds.width * 0.48;
  const y = bounds.y + bounds.height * 0.48;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 90, y + 24, { steps: 8 });
  await page.mouse.up();
  await page.waitForTimeout(250);
  const after = await page.evaluate(() => window.__keyboardState?.());
  expect(after?.desiredYaw).not.toBe(before?.desiredYaw);
});

test('mobile layout does not overflow horizontally', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-mobile', 'Mobile viewport check.');
  await enterPortfolio(page);
  const dimensions = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport + 1);
  await page.locator('#gallery').scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});

test('WCAG accessibility scan has no serious or critical violations', async ({ page }) => {
  await enterPortfolio(page);
  await expect(page.locator('#hero .hero-caption')).toBeVisible();
  await expect(page.locator('#hero .hero-caption')).toHaveCSS('opacity', '1');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();
  const serious = results.violations.filter((violation) =>
    violation.impact === 'serious' || violation.impact === 'critical',
  );
  expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
});

test('3D rendering pauses in About and resumes when returning to the keyboard', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'Render scheduler lifecycle check.');
  await enterPortfolio(page);
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const pausedAt = await page.evaluate(() => window.__keyboardState?.().frames);
  await page.waitForTimeout(650);
  const stillPausedAt = await page.evaluate(() => window.__keyboardState?.().frames);
  expect(stillPausedAt).toBe(pausedAt);
  await page.locator('#hero').scrollIntoViewIfNeeded();
  await page.waitForTimeout(350);
  const resumedAt = await page.evaluate(() => window.__keyboardState?.().frames);
  expect(resumedAt).toBeGreaterThan(stillPausedAt);
});



test('production SEO metadata, sitemap, robots and social preview are valid', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle('Tazio Petersen — Junior Software Developer');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index,follow/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /junior software developer/i);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://tazio.is-a.dev/');
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://tazio.is-a.dev/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://tazio.is-a.dev/assets/og-portfolio.png');
  const socialImage = await page.request.get('/assets/og-portfolio.png');
  expect(socialImage.ok()).toBeTruthy();
  expect(socialImage.headers()['content-type']).toContain('image/png');
  const robots = await page.request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  expect(await robots.text()).toContain('Sitemap: https://tazio.is-a.dev/sitemap.xml');
  const sitemap = await page.request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('https://tazio.is-a.dev/');
  const structuredData = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(structuredData || '{}').name).toBe('Tazio Petersen');
});


test('photography carousel loads on approach and responds to navigation', async ({ page }) => {
  await enterPortfolio(page);
  await page.locator('#photography').scrollIntoViewIfNeeded();
  const activeDot = page.locator('.photo-dot[aria-current="true"]');
  await expect(activeDot).toHaveCount(1);
  const before = await activeDot.getAttribute('aria-label');
  await page.locator('#photo-carousel-next').click();
  await expect(page.locator('.photo-dot[aria-current="true"]')).not.toHaveAttribute('aria-label', before || '');
});


test('opening reveals the poster even when the renderer is still downloading', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'Shared startup behavior.');
  let release!: () => void;
  const gate = new Promise<void>(resolve => { release = resolve; });
  await page.route('**/three-vendor-*.js', async route => { await gate; await route.continue(); });
  try {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#opening-flight')).toBeHidden({ timeout: 12_000 });
    await expect(page.locator('body')).not.toHaveClass(/webgl-ready/);
    await expect(page.locator('#stage')).toBeVisible();
    expect(await page.locator('#stage').evaluate(el => getComputedStyle(el, '::before').backgroundImage)).toContain('keyboard-poster.webp');
  } finally { release(); }
  await page.waitForFunction(() => window.__portfolioDiagnostics?.().runtime === 'ready', null, { timeout: 60_000 });
  await expect(page.locator('body')).toHaveClass(/webgl-ready/);
});


test('Forge is available as a sixth project with real screenshots', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop');
  await enterPortfolio(page);
  await page.locator('#copy-KeyF').scrollIntoViewIfNeeded();
  await expect(page.locator('#copy-KeyF')).toHaveClass(/shown/, {timeout:15000});
  await page.locator('#copy-KeyF').click();
  await expect(page.locator('#article-content')).toContainText('Forge');
  await expect(page.locator('#article-content .project-evidence img')).toHaveCount(3);
  await expect(page.locator('#article-content')).toContainText('Private repository.');
  await page.locator('[data-day="4"]').click();
  await expect(page.locator('.demo-result')).toContainText('2 workouts');
  await page.locator('#close').click();
  await expect(page.locator('#domain')).toBeHidden();
});


test('all six exhibition slots remain separate across screen sizes', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'Resize matrix covered in desktop browser.');
  await enterPortfolio(page);
  await expect(page.locator('#gallery h1')).toHaveText('Selected work / 06');
  for (const [width,height] of [[1440,900],[1600,820],[1920,1080],[1024,768],[820,1180],[390,844]]) {
    await page.setViewportSize({width,height});
    const boxes = await page.locator('#project-grid .project').evaluateAll(elements => elements.map(el => {const r=el.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,key:el.querySelector('[data-code]')?.getAttribute('data-code')};}));
    expect(boxes.length).toBe(6);
    for (let i=0;i<boxes.length;i++) {
      const a=boxes[i];
      expect(a.left).toBeGreaterThanOrEqual(-1);expect(a.right).toBeLessThanOrEqual(width+1);
      for (const b of boxes.slice(i+1)) {
        const overlap=Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1;
        expect(overlap,`${width}x${height}: ${a.key} overlaps ${b.key}`).toBe(false);
      }
    }
  }
});


test('mobile no-WebGL fallback has named, readable, sufficiently large controls', async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop', 'Explicit mobile fallback viewport.');
  const browser = await chromium.launch({args: ['--no-sandbox', '--disable-webgl']});
  try {
    const context = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4175/');
    await expect(page.locator('body')).toHaveClass(/no-3d/);
    await expect(page.locator('#opening-flight')).toBeHidden();
    await expect(page.locator('#fallback').getByRole('button',{name:'Space',exact:true})).toHaveCount(1);
    await expect(page.locator('#fallback').getByRole('button',{name:'Status display',exact:true})).toHaveCount(1);
    const smallest = await page.locator('#fallback .fallback-row button').evaluateAll(buttons => Math.min(...buttons.map(button => button.getBoundingClientRect().width)));
    expect(smallest).toBeGreaterThanOrEqual(24);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
    const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']).analyze();
    const failed = result.violations.filter(v=>v.impact==='critical'||v.impact==='serious'||v.id==='target-size');
    expect(failed,JSON.stringify(failed,null,2)).toEqual([]);
    await page.locator('#copy-KeyF').click();
    await expect(page.locator('#article-content')).toContainText('Forge');
    await page.locator('#close').click();
    await expect(page.locator('#domain')).toBeHidden();
  } finally { await browser.close(); }
});
