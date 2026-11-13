import { apiClient } from "@/services";
import type { ListingResponse } from "@/features/home-owner/properties/types/property.types";
import type { Coords } from "@/context/CurrentLocationContext";
import {
  AvailablePropertyFilters,
  Coverage,
  GuestPropertyListing,
} from "../guest.types";
import { filtersToSearchParams } from "../guest.utils";

export const LISTINGS_PAGE_SIZE = 10;

export const getPublishedListings = async ({
  page,
  pageSize = LISTINGS_PAGE_SIZE,
  filters = {},
  near,
}: {
  page: number;
  pageSize?: number;
  filters?: AvailablePropertyFilters;
  /** The visitor's location; the API then returns the closest properties first. */
  near?: Coords | null;
}): Promise<GuestPropertyListing[]> => {
  const result = await apiClient.get("/available-properties", {
    params: {
      ...Object.fromEntries(filtersToSearchParams(filters)),
      ...(near && {
        nearLatitude: near.latitude,
        nearLongitude: near.longitude,
      }),
      page,
      pageSize,
    },
  });
  return result.data.data;
};

export const getPublishedListing = async (
  id: string,
): Promise<ListingResponse> => {
  const result = await apiClient.get(`/properties/${id}`);
  return result.data.data;
};

export const getCoverage = async (): Promise<Coverage[]> => {
  const result = await apiClient.get("/coverage/states");
  return result.data.data;
};
