"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  addListingReview,
  getCoverage,
  getListingReviews,
  getListingReviewSummary,
  getPublishedListing,
  getPublishedListings,
  getReviewComments,
} from "../services/guest.service";
import type { Coords } from "@/context/CurrentLocationContext";
import type { AvailablePropertyFilters, ListingReview } from "../guest.types";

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

export const useGetListingReviews = (listingId: string, page: number) => {
  return useQuery({
    queryKey: ["listing-reviews", listingId, page],
    queryFn: () => getListingReviews({ listingId, page }),
    placeholderData: keepPreviousData,
    enabled: !!listingId,
    meta: { errorTitle: "Could not load reviews" },
  });
};

export const useGetListingReviewSummary = (listingId: string) => {
  return useQuery({
    queryKey: ["listing-review-summary", listingId],
    queryFn: () => getListingReviewSummary(listingId),
    enabled: !!listingId,
    meta: { errorTitle: "Could not load review summary" },
  });
};

export const useAddListingReview = (
  listingId: string,
  onSuccess: (review: ListingReview) => void,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addListingReview,
    onSuccess: (review) => {
      queryClient.invalidateQueries({ queryKey: ["listing-reviews", listingId] });
      queryClient.invalidateQueries({
        queryKey: ["listing-review-summary", listingId],
      });
      onSuccess(review);
    },
    meta: { errorTitle: "Could not add your review" },
  });
};

/** Comments on one review; only fetched while that review is open. */
export const useGetReviewComments = (reviewId: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["review-comments", reviewId],
    queryFn: () => getReviewComments({ reviewId }),
    enabled: enabled && !!reviewId,
    meta: { errorTitle: "Could not load comments" },
  });
};
