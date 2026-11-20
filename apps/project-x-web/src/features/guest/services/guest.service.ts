import { apiClient } from "@/services";
import {
  AddReviewPayload,
  Coverage,
  GuestListingDetails,
  GuestPropertyListing,
  ListingFilters,
  ListingReview,
  ListingReviewPage,
  ListingReviewSummary,
  ReviewComment,
} from "../guest.types";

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
): Promise<GuestListingDetails> => {
  const result = await apiClient.get(`/available-properties/${id}`);
  return result.data.data;
};

export const getCoverage = async (): Promise<Coverage[]> => {
  const result = await apiClient.get("/coverage/states");
  return result.data.data;
};

export const REVIEWS_PAGE_SIZE = 8;

export const getListingReviews = async ({
  listingId,
  page,
  pageSize = REVIEWS_PAGE_SIZE,
}: {
  listingId: string;
  page: number;
  pageSize?: number;
}): Promise<ListingReviewPage> => {
  const result = await apiClient.get(`/reviews/listings/${listingId}`, {
    params: { page, pageSize },
  });
  return {
    reviews: result.data.data ?? [],
    totalPages: result.data.metadata?.totalPages ?? 0,
  };
};

export const getListingReviewSummary = async (
  listingId: string,
): Promise<ListingReviewSummary> => {
  const result = await apiClient.get(`/reviews/listings/${listingId}/summary`);
  return result.data.data;
};

export const addListingReview = async ({
  listingId,
  payload,
}: {
  listingId: string;
  payload: AddReviewPayload;
}): Promise<ListingReview> => {
  const result = await apiClient.post(`/reviews/listings/${listingId}`, payload);
  return result.data.data;
};

export const REVIEW_COMMENTS_PAGE_SIZE = 20;

export const getReviewComments = async ({
  reviewId,
  page = 1,
  pageSize = REVIEW_COMMENTS_PAGE_SIZE,
}: {
  reviewId: string;
  page?: number;
  pageSize?: number;
}): Promise<ReviewComment[]> => {
  const result = await apiClient.get(`/reviews/${reviewId}/comments`, {
    params: { page, pageSize },
  });
  return result.data.data ?? [];
};
