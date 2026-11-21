import { Container, Text } from "@repo/ui";
import { PropertyCardSkeleton } from "@/features/home-owner/properties/components/property-card-skeleton";
import { useGetPublishedListings } from "../../hooks/guest.hooks";
import type { ListingFilters } from "../../guest.types";
import { PropertyListingCard } from "../homepage/property-listing-card";

const SKELETON_COUNT = 8;
const GRID_CLASS =
  "grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4";

export const AvailablePropertyListing = ({
  filters,
}: {
  filters?: ListingFilters;
}) => {
  const { data: properties, isLoading, isError } = useGetPublishedListings(
    1,
    filters,
  );

  return isLoading ? (
    <Container className={GRID_CLASS}>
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
        : filters && Object.keys(filters).length > 0
          ? "No properties match your preferences yet. Try widening your search."
          : "No properties are available yet."}
    </Text>
  );
};
