import type { ListingResponse } from "@/features/home-owner/properties/types/property.types";
import type {
  ReviewedProperty,
  ReviewItem,
  ReviewReply,
} from "@/features/home-owner/reviews/data/reviews.mock";
import { getInitials } from "@repo/utils";
import { REVIEW_CATEGORIES } from "./guest.constants";
import type {
  GalleryMedia,
  GuestListingDetails,
  GuestPropertyDetails,
  ListingReview,
  ListingReviewSummary,
  ReviewComment,
} from "./guest.types";

export const PLACEHOLDER_IMAGE = "/guest/property-placeholder.png";

const PERIOD_MAP = {
  MONTHLY: "monthly",
  BIANNUAL: "bi-annually",
  ANNUALLY: "annually",
} as const;

const FURNISHING_LABEL = {
  FULLY_FURNISHED: "Fully furnished",
  SEMI_FURNISHED: "Semi furnished",
  NOT_FURNISHED: "Not furnished",
} as const;

const CONDITION_LABEL = {
  NEWLY_BUILT: "Newly Built",
  OLDER_PROPERTY: "Older Property",
} as const;

const formatDate = (value: string | null) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

const isAddressShared = (listing: GuestListingDetails) =>
  listing.exactAddressShared !== false;

// Private listings have no addressLine, so lead with the neighbourhood.
const formatLocation = (listing: GuestListingDetails) =>
  [
    isAddressShared(listing) ? listing.addressLine : listing.neighbourhood,
    listing.lgaName,
    listing.stateName,
  ]
    .filter(Boolean)
    .join(", ");

const sortedImages = (listing: ListingResponse) =>
  [...(listing.images ?? [])].sort((a, b) => a.position - b.position);

const listerRole = (listing: ListingResponse) =>
  listing.relationshipType === "AGENT" ? "Agent" : "House Owner";

const yesNo = (value: boolean | null) => (value ? "Yes" : "No");


export const toGalleryMedia = (listing: ListingResponse): GalleryMedia[] => {
  const images: GalleryMedia[] = sortedImages(listing).map((image, index) => ({
    id: `image-${index}`,
    type: "image",
    src: image.url,
  }));
  return listing.videoUrl
    ? [...images, { id: "video", type: "video", src: listing.videoUrl }]
    : images;
};

export const toGuestPropertyDetails = (
  listing: GuestListingDetails,
): GuestPropertyDetails => ({
  id: listing.id ?? "",
  price: listing.rentAmount ?? 0,
  period: PERIOD_MAP[listing.rentPaymentFrequency ?? "ANNUALLY"],
  date: formatDate(listing.createdAt),
  location: formatLocation(listing),
  isAddressShared: isAddressShared(listing),
  type: listing.propertyTypeName ?? "",
  beds: listing.bedroomCount ?? 0,
  baths: listing.bathroomCount ?? 0,
  toilets: listing.toiletCount ?? 0,
  description: (listing.description ?? "").split(/\n+/).filter(Boolean),
  locationInfo: [
    { label: "State", value: listing.stateName ?? "-" },
    { label: "Area", value: listing.neighbourhood ?? "-" },
    { label: "LGA", value: listing.lgaName ?? "-" },
    // Only present when the owner/agent shared the exact address.
    ...(isAddressShared(listing) && listing.addressLine
      ? [{ label: "Address", value: listing.addressLine }]
      : []),
    ...(isAddressShared(listing) && listing.landmark
      ? [{ label: "Landmark", value: listing.landmark }]
      : []),
  ],
  overview: [
    { label: "Property Type", value: listing.propertyTypeName ?? "-" },
    { label: "Available Unit", value: String(listing.unitCount ?? "-") },
    {
      label: "Furnishing",
      value: listing.furnishingStatus
        ? FURNISHING_LABEL[listing.furnishingStatus]
        : "-",
    },
    {
      label: "Condition",
      value: listing.propertyCondition
        ? CONDITION_LABEL[listing.propertyCondition]
        : "-",
    },
    { label: "Bedrooms", value: String(listing.bedroomCount ?? "-") },
    { label: "Bathrooms", value: String(listing.bathroomCount ?? "-") },
    { label: "Toilets", value: String(listing.toiletCount ?? "-") },
    {
      label: "Water Source",
      value: (listing.waterSources ?? []).map((s) => s.name).join(", ") || "-",
    },
    {
      label: "Parking Space",
      value: listing.parkingAvailable ? "Available" : "Not available",
    },
    { label: "Fencing & Gated", value: yesNo(listing.fencedOrGated) },
  ],
  amenities: (listing.amenities ?? []).map((amenity) => ({
    icon: "✔️",
    label: amenity.name,
  })),
  propertyCode: listing.friendlyId ?? "",
  pricing: {
    rent: listing.rentAmount ?? 0,
    agency: listing.agencyFee ?? 0,
    caution: listing.cautionFee ?? 0,
    serviceCharge: listing.serviceCharge ?? 0,
  },
  // The listing payload only carries ownerId, so the lister's name isn't known.
  lister: {
    firstName: "Property",
    lastName: "Lister",
    role: listing.relationshipType === "AGENT" ? "Agent" : "Owner",
  },
});

const nameInitials = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  return getInitials(parts[0], parts.length > 1 ? parts[parts.length - 1] : "");
};

/** API review -> the row shape the shared review components render. */
export const toReviewItem = (review: ListingReview): ReviewItem => ({
  id: review.id,
  author: review.reviewer?.name || "Anonymous",
  initials: nameInitials(review.reviewer?.name ?? "") || "?",
  date: formatDate(review.createdAt),
  rating: review.overallRating,
  comment: review.reviewText ?? "",
  likes: review.likeCount,
  replies: review.commentCount,
});

/** API summary -> the shape RatingBreakdown expects. */
export const toReviewSummary = (
  summary: ListingReviewSummary,
): ReviewedProperty => ({
  id: summary.listingId,
  title: "",
  address: "",
  image: "",
  rating: summary.averageRating,
  totalReviews: summary.totalReviews,
  categories: REVIEW_CATEGORIES.map(({ label, breakdownKey }) => ({
    label,
    score: summary.ratingBreakdown?.[breakdownKey] ?? 0,
  })),
  reviews: [],
});

/** API comment -> a reply in the review thread. Comments can't be liked. */
export const toReviewReply = (comment: ReviewComment): ReviewReply => ({
  id: comment.id,
  author: comment.author?.name || "Anonymous",
  initials: nameInitials(comment.author?.name ?? "") || "?",
  date: formatDate(comment.createdAt),
  comment: comment.content,
  likes: 0,
});
