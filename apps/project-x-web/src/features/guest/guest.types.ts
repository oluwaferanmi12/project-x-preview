import type { StaticImageData } from "next/image";
import type { ListingResponse } from "@/features/home-owner/properties/types/property.types";

export interface GuestPropertyOwner {
  id: string;
  firstName: string;
  lastName: string;
  avatar: string | null;
}

/** A listing from the public /available-properties list: the full listing plus its owner and cover image. */
export interface GuestPropertyListing extends ListingResponse {
  owner: GuestPropertyOwner;
  coverImageUrl: string;
  neighbourhood: string;
}

/**
 * A single published listing from GET /available-properties/{id}.
 * When `exactAddressShared` is false the API nulls addressLine, landmark,
 * latitude and longitude; state, LGA and neighbourhood stay visible.
 */
export interface GuestListingDetails extends ListingResponse {
  exactAddressShared: boolean | null;
  neighbourhood: string | null;
}

/** Per-category scores, as returned by the reviews API. */
export interface ReviewRatingBreakdown {
  cleanliness: number;
  communication: number;
  accuracy: number;
  valueForMoney: number;
}

/** A review from GET /reviews/listings/{listingId}. */
export interface ListingReview {
  id: string;
  listingId: string;
  reviewer: { id: string; name: string };
  overallRating: number;
  ratingBreakdown: ReviewRatingBreakdown;
  reviewText: string | null;
  likeCount: number;
  commentCount: number;
  likedByCurrentUser: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

/** A comment on a review, from GET /reviews/{reviewId}/comments. */
export interface ReviewComment {
  id: string;
  reviewId: string;
  author: { id: string; name: string };
  content: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface ListingReviewPage {
  reviews: ListingReview[];
  totalPages: number;
}

/** GET /reviews/listings/{listingId}/summary */
export interface ListingReviewSummary {
  listingId: string;
  totalReviews: number;
  averageRating: number;
  ratingBreakdown: ReviewRatingBreakdown;
}

/** POST /reviews/listings/{listingId} */
export interface AddReviewPayload {
  overallRating: number;
  cleanlinessRating: number;
  communicationRating: number;
  accuracyRating: number;
  valueForMoneyRating: number;
  reviewText: string;
}

export type PropertyDetailsTab = "details" | "reviews";

export interface GuestPropertyDetails {
  id: string;
  price: number;
  period: "annually" | "bi-annually" | "monthly";
  date: string;
  location: string;
  /** False when the owner/agent chose to keep the exact location private. */
  isAddressShared: boolean;
  type: string;
  beds: number;
  baths: number;
  toilets: number;
  description: string[];
  locationInfo: { label: string; value: string }[];
  overview: { label: string; value: string }[];
  amenities: { icon: string; label: string }[];
  propertyCode: string;
  pricing: {
    rent: number;
    agency: number;
    caution: number;
    serviceCharge: number;
  };
  lister: { firstName: string; lastName: string; role: "Agent" | "Owner" };
}

export interface GalleryMedia {
  id: string;
  type: "image" | "video";
  src: string | StaticImageData;
}

export interface Coverage {
  stateId: string;
  stateName: string;
  displayName: string;
  mapKey: string;
  imageUrl: string;
  availableListingCount: number;
}

/**
 * Filters for GET /available-properties. The keys match the API's query
 * params and the /available-properties page URL, so one set of names is used
 * everywhere. Leave a key out to not filter by it.
 */
export interface AvailablePropertyFilters {
  stateId?: string;
  lgaId?: string;
  neighbourhood?: string;
  propertyTypeIds?: string[];
  bedroomCounts?: number[];
  bathroomCounts?: number[];
  toiletCounts?: number[];
  minRent?: number;
  maxRent?: number;
}
