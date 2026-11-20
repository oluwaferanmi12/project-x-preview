"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getCoverage,
  getPublishedListing,
  getPublishedListings,
} from "../services/guest.service";
import type { ListingFilters } from "../guest.types";

export const useGetPublishedListings = (
  page: number,
  filters: ListingFilters = {},
) => {
  return useQuery({
    queryKey: ["guest-listings", page, filters],
    queryFn: () => getPublishedListings({ page, filters }),
    placeholderData: keepPreviousData,
    meta: { errorTitle: "Could not load properties" },
  });
};

export const useGetPublishedListing = (id: string) => {
  return useQuery({
    queryKey: ["guest-listing", id],
    queryFn: () => getPublishedListing(id),
    meta: { errorTitle: "Could not load property" },
  });
};

export const useGetCoverage = () => {
  return useQuery({
    queryKey: ["coverage"],
    queryFn: getCoverage,
  });
};
