export const themes = {
  "paper-light": "Paper Light",
  "terminal-dark": "Terminal Dark",
  "tactile-pop": "Tactile Pop",
  "editorial-warm": "Editorial Warm",
  "midnight-indigo": "Midnight Indigo",
} as const;

export type Theme = keyof typeof themes;

export const APP_CONFIG = {
  APP_ID: "70",
  APP_SLUG: "httpdebug",
  APP_NAME: "HTTP, CORS & CSP Header Lab",
  APP_SHORT_NAME: "HTTPDebug",
  APP_TAGLINE: "Diagnose CORS errors, build Content-Security-Policy headers, and search all HTTP status codes offline.",
  CATEGORY: "study",
  DEFAULT_THEME: "terminal-dark" as Theme,
};
