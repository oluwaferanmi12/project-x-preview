import type { GuestPropertyListing } from "@/features/guest/guest.types";

// TODO(backend): the API has no endpoint for this yet. Swap the body for the
// real call, e.g. `apiClient.get("/…/saved").then((r) => r.data.data)`, once
// it ships. The page, hook and query key depend only on this function.

/** Listings the signed-in user (renter or home owner) has saved (bookmarked). */
export const getSavedProperties = async (): Promise<GuestPropertyListing[]> =>
  [];
