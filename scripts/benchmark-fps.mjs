import { existsSync } from 'node:fs';
import { chromium } from '@playwright/test';

const url = process.env.BENCH_URL || 'http://127.0.0.1:5173/';
const systemChrome = '/usr/bin/google-chrome-stable';
const executablePath = process.env.CHROME_PATH || (existsSync(systemChrome) ? systemChrome : undefined);
const headless = process.env.BENCH_HEADLESS !== 'false';
const args = process.env.CI
  ? ['--no-sandbox', '--disable-dev-shm-usage', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader']
  : headless
    ? ['--enable-webgl', '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=default']
    : ['--enable-webgl', '--ignore-gpu-blocklist'];
const width = Number(process.env.BENCH_WIDTH || 1440);
const height = Number(process.env.BENCH_HEIGHT || 900);
const mobile = process.env.BENCH_MOBILE === 'true' || (process.env.BENCH_MOBILE !== 'false' && width <= 700);
const deviceScaleFactor = Number(process.env.BENCH_DPR || (mobile ? 3 : 1));

const browser = await chromium.launch({ headless, executablePath, args });
try {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor,
    isMobile: mobile,
    hasTouch: mobile,
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    window.__benchmarkLongTasks = [];
    if (PerformanceObserver.supportedEntryTypes.includes('longtask')) {
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          window.__benchmarkLongTasks.push({ startMs: Math.round(entry.startTime), durationMs: Math.round(entry.duration) });
        }
      });
      observer.observe({ type: 'longtask', buffered: true });
    }
  });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60_000 });
  await page.waitForFunction(
    () => window.__portfolioDiagnostics?.().runtime === 'ready',
    null,
    { timeout: 90_000 },
  );
  await page.waitForFunction(() => document.getElementById('opening-flight')?.hidden === true, null, { timeout: 20_000 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(800);

  const measure = async (label, duration = 4000) => page.evaluate(async ({ label, duration }) => {
    const durations = [];
    let previous;
    await new Promise((resolve) => {
      const start = performance.now();
      const sample = (now) => {
        if (previous !== undefined) durations.push(now - previous);
        previous = now;
        if (now - start < duration) requestAnimationFrame(sample);
        else resolve();
      };
      requestAnimationFrame(sample);
    });
    const sorted = [...durations].sort((a, b) => a - b);
    const averageFrameMs = durations.reduce((sum, value) => sum + value, 0) / Math.max(1, durations.length);
    const p95FrameMs = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))] || 0;
    const canvas = document.querySelector('#stage canvas');
    const gl = canvas?.getContext('webgl2') || canvas?.getContext('webgl');
    const debugInfo = gl?.getExtension('WEBGL_debug_renderer_info');
    const keyboard = window.__keyboardState?.() ?? null;
    return {
      phase: label,
      scrollY,
      samples: durations.length,
      averageFrameMs: Number(averageFrameMs.toFixed(2)),
      p95FrameMs: Number(p95FrameMs.toFixed(2)),
      averageFps: Number((1000 / Math.max(1, averageFrameMs)).toFixed(1)),
      overBudgetPercent: Number((durations.filter((value) => value > 17.3).length / Math.max(1, durations.length) * 100).toFixed(1)),
      maxFrameMs: Number((sorted[sorted.length - 1] || 0).toFixed(2)),
      renderer: gl ? gl.getParameter(gl.RENDERER) : 'WebGL unavailable',
      unmaskedRenderer: gl && debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : 'not exposed',
      pointerCoarse: matchMedia('(pointer: coarse)').matches,
      deviceProfile: window.__portfolioDeviceProfile ?? null,
      keyboard,
    };
  }, { label, duration });

  const startup = await page.evaluate(() => ({
    marks: Object.fromEntries(performance.getEntriesByType('mark').filter(entry => /^(intro-|keyboard-|portfolio-)/.test(entry.name)).map(entry => [entry.name, Math.round(entry.startTime)])),
    longTasks: window.__benchmarkLongTasks ?? [],
  }));
  const phases = [];
  phases.push(await measure('keyboard idle / hero'));
  await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 1.2, behavior: 'instant' }));
  await page.waitForTimeout(1200);
  phases.push(await measure('scroll extraction / project layout'));
  await page.evaluate(() => window.exhibitOpen?.('KeyL', 50, 50));
  await page.waitForFunction(
    () => parseFloat(document.getElementById('domain')?.style.getPropertyValue('--reveal') || '0') >= 145,
    null,
    { timeout: 15_000 },
  );
  phases.push(await measure('expanded project environment'));
  await page.evaluate(() => window.exhibitClose?.());
  await page.waitForFunction(() => document.getElementById('domain')?.hidden === true, null, { timeout: 15_000 });
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const framesBeforePause = await page.evaluate(() => window.__keyboardState?.().frames ?? null);
  await page.waitForTimeout(1000);
  const framesAfterPause = await page.evaluate(() => window.__keyboardState?.().frames ?? null);

  console.log(JSON.stringify({
    url,
    viewport: { width, height },
    mobileEmulation: mobile,
    deviceScaleFactor,
    pointerCoarse: await page.evaluate(() => matchMedia('(pointer: coarse)').matches),
    deviceProfile: await page.evaluate(() => window.__portfolioDeviceProfile ?? null),
    targetFps: 60,
    startup,
    phases,
    aboutSectionPause: {
      framesBefore: framesBeforePause,
      framesAfter: framesAfterPause,
      paused: framesBeforePause !== null && framesBeforePause === framesAfterPause,
    },
    pageErrors,
  }, null, 2));
  if (pageErrors.length) process.exitCode = 1;
} finally {
  await browser.close();
}
