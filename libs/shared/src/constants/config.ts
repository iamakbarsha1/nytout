export const APP_NAME = "NytOut";
export const APP_TAGLINE = "Find your vibe tonight";
export const APP_DESCRIPTION =
  "Late-night food, culture & experiences. Discover what's happening tonight.";

export const PRICE_RANGES = [
  { value: 1, label: "Budget", symbol: "\u20B9" },
  { value: 2, label: "Mid-Range", symbol: "\u20B9\u20B9" },
  { value: 3, label: "Premium", symbol: "\u20B9\u20B9\u20B9" },
] as const;

export const DEFAULT_CITY = "chennai";

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 50,
} as const;

export const CROWD_DENSITY_WINDOW_HOURS = 2;
export const CROWD_AGGREGATION_INTERVAL_MIN = 5;
