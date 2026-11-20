"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, DateIcon } from "@repo/icons";
import { Button, Container, GeneralSpacer, Text } from "@repo/ui";
import { FeaturePill } from "@/features/home-owner/properties/components/nuggets/feature-pill";
import { HomeFooter } from "../components/homepage/footer";
import { PropertyListingCard } from "../components/homepage/property-listing-card";
import { PropertyDetailsTab } from "../components/property-details/property-details-tab";
import { PropertyDetailsTabs } from "../components/property-details/property-details-tabs";
import {
  PropertyMainMedia,
  PropertyThumbnails,
} from "../components/property-details/property-media-gallery";
import { PropertyReviewsTab } from "../components/property-details/property-reviews-tab";
import {
  PropertyAgentCard,
  PropertyCheckoutCard,
  PropertyMapCard,
} from "../components/property-details/property-sidebar";
import { LoginRequiredModal } from "../components/property-details/login-required-modal";
import { AddReviewModal } from "../components/property-details/add-review-modal";
import { ReviewSuccessModal } from "../components/property-details/review-success-modal";
import { PropertyGalleryModal } from "../components/property-details/property-gallery-modal";
import {
  useGetPublishedListing,
  useGetPublishedListings,
} from "../hooks/guest.hooks";
import { toGalleryMedia, toGuestPropertyDetails } from "../guest.mappers";
import { PLACEHOLDER_IMAGE } from "../guest.constants";
import { PropertyDetailsTab as TabKey } from "../guest.types";
import { useAuthStore } from "@/store/useAuthStore";

function PropertyDetailsScreen({ propertyId }: { propertyId: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("details");
  const [loginOpen, setLoginOpen] = useState(false);
  const [addReviewOpen, setAddReviewOpen] = useState(false);
  const [addedReviewId, setAddedReviewId] = useState<string | null>(null);
  const [focusReviewId, setFocusReviewId] = useState<string | null>(null);
  // undefined = closed, null = grid view, number = single image.
  const [gallery, setGallery] = useState<number | null | undefined>(undefined);
  const isSignedIn = useAuthStore((s) => s._hasHydrated && s.isAuthenticated);
  // Guests are asked to sign in; signed-in users get the action itself.
  const requireLogin =
    (action?: () => void) => () =>
      isSignedIn ? action?.() : setLoginOpen(true);
  const handleAddReview = requireLogin(() => setAddReviewOpen(true));
  // TODO: wire these once messaging and owner contact details exist —
  // the API exposes neither yet.
  const handleMessage = requireLogin();
  const handleCall = requireLogin();
  const { data: listing, isLoading, isError } = useGetPublishedListing(propertyId);
  const { data: listings } = useGetPublishedListings(1);

  if (isLoading || !listing) {
    return (
      <Container>
        <GeneralSpacer>
          <Container className="py-24 text-center">
            <Text variant="body-sm" tone="secondary">
              {isError
                ? "We couldn't load this property. Please try again."
                : "Loading property..."}
            </Text>
          </Container>
        </GeneralSpacer>
        <HomeFooter />
      </Container>
    );
  }

  const property = toGuestPropertyDetails(listing);
  const media = toGalleryMedia(listing);
  const images = media.filter((item) => item.type === "image");
  const thumbnails = images.slice(0, 4).map((item) => item.src);
  const similar = (listings ?? [])
    .filter((item) => item.id !== propertyId)
    .slice(0, 8);

  return (
    <Container>
      <GeneralSpacer>
        <Container className="pb-16 pt-6">
          <Button
            variant="transparent"
            shorter
            onClick={() => router.back()}
            leftIcon={<ArrowLeft size={16} />}
            className="mb-4 !px-0 text-primary hover:!bg-transparent"
          >
            <Text as="span" variant="body-xs" tone="primary">
              {property.location}
            </Text>
          </Button>

          {/* One column on mobile, with `order` interleaving the two wrappers
              (display: contents); two real columns from lg up. */}
          <Container className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-6">
            <Container className="contents min-w-0 lg:flex lg:flex-col lg:gap-5">
              <PropertyMainMedia
                src={images[0]?.src ?? PLACEHOLDER_IMAGE}
                hasVideo={media.length > images.length}
                alt={property.location}
                className="order-1"
              />

              <Container className="order-3 flex flex-col gap-3">
                <Container className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <Container className="flex items-baseline gap-2">
                    <Text variant="h2" tone="primary" className="!font-bold">
                      ₦{property.price.toLocaleString("en-NG")}
                    </Text>
                    <Text variant="body-xs" tone="secondary">
                      ({property.period})
                    </Text>
                  </Container>
                  <Container className="flex items-center gap-1 text-secondary">
                    <DateIcon size={14} />
                    <Text variant="body-xs" tone="secondary">
                      {property.date}
                    </Text>
                  </Container>
                </Container>

                <Container className="flex flex-wrap gap-2">
                  <FeaturePill icon="🏠" label={property.type} />
                  <FeaturePill icon="🛏️" label={`${property.beds} Beds`} />
                  <FeaturePill icon="🛁" label={`${property.baths} Baths`} />
                  <FeaturePill icon="🚽" label={`${property.toilets} Toilets`} />
                </Container>
              </Container>

              <Container className="order-6 flex min-w-0 flex-col gap-5">
                <PropertyDetailsTabs active={tab} onChange={setTab} />
                {tab === "details" ? (
                  <PropertyDetailsTab property={property} />
                ) : (
                  <PropertyReviewsTab
                    // Remount on "View review" so the new review starts expanded.
                    key={focusReviewId ?? "reviews"}
                    listingId={propertyId}
                    onAddReview={handleAddReview}
                    focusReviewId={focusReviewId}
                  />
                )}
              </Container>
            </Container>

            <Container className="contents min-w-0 lg:flex lg:flex-col lg:gap-4">
              <PropertyThumbnails
                thumbnails={thumbnails}
                alt={property.location}
                onOpen={setGallery}
                className="order-2"
              />
              <PropertyAgentCard
                property={property}
                className="order-4 hidden lg:block"
                onMessage={handleMessage}
                onCall={handleCall}
              />
              <PropertyMapCard
                property={property}
                className="order-5"
                onMessage={handleMessage}
                onCall={handleCall}
              />
              <PropertyCheckoutCard className="order-7" />
            </Container>
          </Container>

          {similar.length > 0 && (
            <>
              <Text variant="h4" tone="primary" className="mb-6 mt-12 !font-bold">
                See similar properties
              </Text>
              <Container className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                {similar.map((item) => (
                  <PropertyListingCard key={item.id} property={item} />
                ))}
              </Container>
            </>
          )}
        </Container>
      </GeneralSpacer>
      <HomeFooter />
      {loginOpen && !isSignedIn && <LoginRequiredModal onClose={() => setLoginOpen(false)} />}
      {addReviewOpen && isSignedIn && (
        <AddReviewModal
          listingId={propertyId}
          onClose={() => setAddReviewOpen(false)}
          onAdded={(review) => {
            setAddReviewOpen(false);
            setAddedReviewId(review.id);
          }}
        />
      )}
      {addedReviewId && (
        <ReviewSuccessModal
          onClose={() => setAddedReviewId(null)}
          onViewReview={() => {
            setFocusReviewId(addedReviewId);
            setTab("reviews");
            setAddedReviewId(null);
          }}
        />
      )}
      {gallery !== undefined && (
        <PropertyGalleryModal
          items={media}
          alt={property.location}
          initialIndex={gallery}
          onClose={() => setGallery(undefined)}
        />
      )}
    </Container>
  );
}

export default PropertyDetailsScreen;
