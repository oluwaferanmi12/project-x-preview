import type { RenterPreferences } from "./onboarding.types";

/**
 * Maps preferences onto the /available-properties filter params.
 * Payment frequency and amenities are kept in the preferences store only:
 * the listing API has no filter for them yet.
 */
export const toListingSearchParams = (
  preferences: RenterPreferences,
): URLSearchParams => {
  const params = new URLSearchParams();
  const set = (key: string, value: string) => {
    if (value) params.set(key, value);
  };

  set("stateId", preferences.stateId);
  set("lgaId", preferences.lgaId);
  set("neighbourhood", preferences.neighbourhood.trim());
  set("propertyTypeIds", preferences.propertyTypeIds.join(","));
  set("bedroomCounts", preferences.bedroomCount);

  const [minRent = "", maxRent = ""] = preferences.rentRange.split("-");
  set("minRent", minRent);
  set("maxRent", maxRent);

  return params;
};
