import type { GuestPropertyListing } from "@/features/guest/guest.types";

// TODO(backend): the API has no endpoint for this yet (checked the Postman
// collection and probed likely routes). Swap the body for the real call,
// e.g. `apiClient.get("/…/reviewed").then((r) => r.data.data)`, once it ships.
// The page, hook and query key already depend only on this function.

/** Listings the signed-in renter has reviewed. */
export const getReviewedProperties = async (): Promise<
  GuestPropertyListing[]
> => [];
