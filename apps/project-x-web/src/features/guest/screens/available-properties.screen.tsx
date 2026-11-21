"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Container, GeneralSpacer, Text } from "@repo/ui";
import { useCurrentLocation } from "@/context/CurrentLocationContext";
import { AvailablePropertyListing } from "../components/properties/available-property-listing";
import { FilterSearch } from "../components/filter-search";
import { filtersFromSearchParams, hasActiveFilters } from "../guest.utils";

function AvailablePropertiesScreen() {
  // The URL holds the filters, so a search can be shared, bookmarked or
  // reached from the homepage search bar.
  const searchParams = useSearchParams();
  const filters = useMemo(
    () => filtersFromSearchParams(searchParams),
    [searchParams],
  );
  const { coords } = useCurrentLocation();

  const summary = hasActiveFilters(filters)
    ? "Showing properties that match your search"
    : coords
      ? "Showing available properties closest to you"
      : "Showing all available properties";

  return (
    <Container>
      <GeneralSpacer>
        <Container className="pb-16 pt-8">
          <Text variant="h3" tone="primary">
            Available properties
          </Text>
          <Container className="mt-6">
            {/* Remount when the URL changes (e.g. Back) so the fields match it. */}
            <FilterSearch
              key={searchParams.toString()}
              inAvailableProperties
              initialFilters={filters}
            />
          </Container>
          <Text variant="body-sm" tone="primary" className="mb-6 mt-8">
            {summary}
          </Text>
          <AvailablePropertyListing filters={filters} />
        </Container>
      </GeneralSpacer>
    </Container>
  );
}

export default AvailablePropertiesScreen;
