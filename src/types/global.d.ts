interface ImportMetaEnv {
  readonly BASE_URL: string;
  readonly DEV: boolean;
  readonly VITE_CF_WEB_ANALYTICS_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  THREE: Record<string, any>;
  __introReady?: () => void;
  __portfolioSceneReady?: () => void;
  __introSequence?: {
    stage: string;
    camera: number;
    keys: number;
    active: boolean;
  };
  openMeowTakeover?: () => void;
  __keyboardState?: () => unknown;
  __portfolioDiagnostics?: () => {
    threeRevision: string;
    webgpuAvailable: boolean;
    runtime: string;
    legacyScene: string;
    analyticsEnabled: boolean;
  };
}
