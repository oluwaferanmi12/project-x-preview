import type { AvailablePropertyFilters } from "./guest.types";

const DARK = [0x12, 0x12, 0x12];

const hexToRgb = (hex: string) => {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
};

/**
 * Reproduces a Figma linear gradient running from `color` at 0% opacity (top)
 * to #121212 at 100% opacity (bottom). Figma interpolates colour and opacity
 * independently (non-premultiplied), whereas CSS premultiplies, so the stops
 * are computed explicitly to keep the same tint across the card.
 */
export const buildCardGradient = (color: string, steps = 10) => {
  const from = hexToRgb(color);
  const stops = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const [r, g, b] = from.map((c, idx) =>
      Math.round(c + (DARK[idx]! - c) * t),
    );
    return `rgba(${r}, ${g}, ${b}, ${t.toFixed(2)}) ${Math.round(t * 100)}%`;
  });
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
};

const STRING_FILTERS = ["stateId", "lgaId", "neighbourhood"] as const;
const LIST_FILTERS = ["propertyTypeIds"] as const;
const COUNT_FILTERS = [
  "bedroomCounts",
  "bathroomCounts",
  "toiletCounts",
] as const;
const NUMBER_FILTERS = ["minRent", "maxRent"] as const;

/**
 * Turns filters into query params, e.g. { bedroomCounts: [1, 2] } becomes
 * "bedroomCounts=1,2". Empty values are left out. Used for both the page URL
 * and the API request, since they share the same names.
 */
export const filtersToSearchParams = (filters: AvailablePropertyFilters) => {
  const params = new URLSearchParams();
  STRING_FILTERS.forEach((key) => {
    const value = filters[key]?.trim();
    if (value) params.set(key, value);
  });
  [...LIST_FILTERS, ...COUNT_FILTERS].forEach((key) => {
    const values = filters[key];
    if (values?.length) params.set(key, values.join(","));
  });
  NUMBER_FILTERS.forEach((key) => {
    const value = filters[key];
    if (value !== undefined) params.set(key, String(value));
  });
  return params;
};

/** The reverse of filtersToSearchParams; ignores anything malformed. */
export const filtersFromSearchParams = (params: {
  get: (key: string) => string | null;
}): AvailablePropertyFilters => {
  const filters: AvailablePropertyFilters = {};
  STRING_FILTERS.forEach((key) => {
    const value = params.get(key);
    if (value) filters[key] = value;
  });
  LIST_FILTERS.forEach((key) => {
    const values = params.get(key)?.split(",").filter(Boolean);
    if (values?.length) filters[key] = values;
  });
  COUNT_FILTERS.forEach((key) => {
    const values = params
      .get(key)
      ?.split(",")
      .map(Number)
      .filter((count) => Number.isInteger(count) && count > 0);
    if (values?.length) filters[key] = values;
  });
  NUMBER_FILTERS.forEach((key) => {
    const value = Number(params.get(key));
    if (params.get(key) && Number.isFinite(value)) filters[key] = value;
  });
  return filters;
};

export const hasActiveFilters = (filters: AvailablePropertyFilters) =>
  filtersToSearchParams(filters).size > 0;
