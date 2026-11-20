import { apiClient } from "@/services";
import type { ListingResponse } from "@/features/home-owner/properties/types/property.types";
import { Coverage, GuestPropertyListing, ListingFilters } from "../guest.types";

export const LISTINGS_PAGE_SIZE = 10;

export const getPublishedListings = async ({
  page,
  pageSize = LISTINGS_PAGE_SIZE,
  filters = {},
}: {
  page: number;
  pageSize?: number;
  filters?: ListingFilters;
}): Promise<GuestPropertyListing[]> => {
  // Public (no-auth) endpoint — only returns published listings.
  const result = await apiClient.get("/available-properties", {
    params: { ...filters, page, pageSize },
  });
  return result.data.data;
};

export const getPublishedListing = async (
  id: string,
): Promise<ListingResponse> => {
  const result = await apiClient.get(`/available-properties/${id}`);
  return result.data.data;
};

export const getCoverage = async (): Promise<Coverage[]> => {
  const result = await apiClient.get("/coverage/states");
  return result.data.data;
};
