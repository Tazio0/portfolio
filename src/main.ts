import './styles.css';
import './legacy/intro.js';
import './legacy/meow.js';

const root = document.documentElement;
const analyticsToken = import.meta.env.VITE_CF_WEB_ANALYTICS_TOKEN;

function installCloudflareAnalytics(): boolean {
  if (import.meta.env.DEV || !analyticsToken) return false;
  const existing = document.querySelector('script[data-portfolio-analytics]');
  if (existing) return true;
  const script = document.createElement('script');
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.defer = true;
  script.crossOrigin = 'anonymous';
  script.dataset.portfolioAnalytics = 'true';
  script.setAttribute('data-cf-beacon', JSON.stringify({ token: analyticsToken }));
  document.head.append(script);
  return true;
}

function loadWhenNearView(selector: string, loader: () => Promise<unknown>): void {
  const target = document.querySelector(selector);
  if (!target) return;

  let started = false;
  const load = (): void => {
    if (started) return;
    started = true;
    void loader().catch((error: unknown) => {
      console.error(`[portfolio] Could not load section ${selector}:`, error);
    });
  };

  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      load();
    }
  }, { rootMargin: '700px 0px' });
  observer.observe(target);
}

// These sections do not need their interaction code during the opening keyboard sequence.
loadWhenNearView('#about', () => import('./legacy/about.js'));
loadWhenNearView('#photography', () => import('./legacy/photography.js'));

const analyticsEnabled = installCloudflareAnalytics();

window.__portfolioDiagnostics = () => ({
  threeRevision: String(window.THREE?.REVISION ?? 'not-loaded'),
  webgpuAvailable: typeof navigator !== 'undefined' && 'gpu' in navigator,
  runtime: root.dataset.portfolioRuntime ?? 'booting',
  legacyScene: 'lazy-bundled-module',
  analyticsEnabled,
});

window.__portfolioSceneReady = () => {
  root.dataset.portfolioRuntime = 'ready';
  performance.mark('portfolio-runtime-ready');
};

async function bootPortfolio(): Promise<void> {
  root.dataset.portfolioRuntime = 'loading-3d';
  performance.mark('portfolio-bootstrap-start');
  await import('./three-global');
  performance.mark('portfolio-three-ready');
  root.dataset.portfolioRuntime = 'scene-loading';
  await import('./legacy/scene.js');
}

void bootPortfolio().catch((error: unknown) => {
  console.error('[portfolio] Startup failed:', error);
  root.dataset.portfolioRuntime = 'error';
  const notice = document.createElement('div');
  notice.setAttribute('role', 'alert');
  notice.textContent = 'The portfolio could not finish loading. Please refresh the page.';
  Object.assign(notice.style, {
    position: 'fixed',
    zIndex: '99999',
    left: '16px',
    right: '16px',
    bottom: '16px',
    padding: '12px 16px',
    background: '#171717',
    color: '#fff',
    font: '13px/1.5 Arial, sans-serif',
    borderRadius: '6px',
  });
  document.body.append(notice);
});
