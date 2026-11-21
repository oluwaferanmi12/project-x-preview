import type { GuestPropertyListing } from "@/features/guest/guest.types";

// TODO(backend): the API has no endpoints for these yet (checked the Postman
// collection and probed likely routes). Swap each body for the real call,
// e.g. `apiClient.get("/…/saved").then((r) => r.data.data)`, once it ships.
// Pages, hooks and query keys already depend only on these functions.

/** Listings the signed-in renter has saved (bookmarked). */
export const getSavedProperties = async (): Promise<GuestPropertyListing[]> =>
  [];

/** Listings the signed-in renter has reviewed. */
export const getReviewedProperties = async (): Promise<
  GuestPropertyListing[]
> => [];
