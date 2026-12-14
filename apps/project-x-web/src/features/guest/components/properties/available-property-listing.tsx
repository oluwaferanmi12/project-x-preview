import { Container, Text } from "@repo/ui";
import { PropertyCardSkeleton } from "@/features/home-owner/properties/components/property-card-skeleton";
import { useCurrentLocation } from "@/context/CurrentLocationContext";
import type { AvailablePropertyFilters } from "../../guest.types";
import { useGetPublishedListings } from "../../hooks/guest.hooks";
import { hasActiveFilters } from "../../guest.utils";
import { PropertyListingCard } from "../homepage/property-listing-card";

const SKELETON_COUNT = 8;
const GRID_CLASS =
  "grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4";

export const AvailablePropertyListing = ({
  filters,
}: {
  filters?: AvailablePropertyFilters;
}) => {
  const { coords, permission, loading } = useCurrentLocation();
  // Wait until we know whether there's a location to send, so a visitor who
  // already allowed it doesn't get the list loaded twice (without, then with).
  const locationReady =
    permission !== "unknown" && !(permission === "granted" && loading);
  const {
    data: properties,
    isPending,
    isPlaceholderData,
    isError,
  } = useGetPublishedListings(1, {
    filters,
    near: coords,
    enabled: locationReady,
  });

  // isPlaceholderData: the filters changed and the previous results are only
  // being shown while the new ones load, so show skeletons instead.
  return isPending || isPlaceholderData ? (
    <Container className={GRID_CLASS} aria-busy="true">
      {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
        <PropertyCardSkeleton key={index} />
      ))}
    </Container>
  ) : properties && properties.length > 0 ? (
    <Container className={GRID_CLASS}>
      {properties.map((property) => (
        <PropertyListingCard key={property.id} property={property} />
      ))}
    </Container>
  ) : (
    <Text variant="body-sm" tone="secondary" className="py-16 text-center">
      {isError
        ? "We couldn't load properties right now. Please try again."
        : filters && hasActiveFilters(filters)
          ? "No properties match your search. Try removing a filter."
          : "No properties are available yet."}
    </Text>
  );
};
