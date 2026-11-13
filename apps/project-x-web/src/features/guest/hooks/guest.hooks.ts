"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getCoverage,
  getPublishedListing,
  getPublishedListings,
} from "../services/guest.service";
import type { Coords } from "@/context/CurrentLocationContext";
import type { AvailablePropertyFilters } from "../guest.types";

export const useGetPublishedListings = (
  page: number,
  {
    filters = {},
    near = null,
    enabled = true,
  }: {
    filters?: AvailablePropertyFilters;
    near?: Coords | null;
    enabled?: boolean;
  } = {},
) => {
  return useQuery({
    queryKey: ["guest-listings", page, filters, near],
    queryFn: () => getPublishedListings({ page, filters, near }),
    enabled,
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
