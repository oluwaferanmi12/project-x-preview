"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Container, GeneralSpacer, Text } from "@repo/ui";
import { AvailablePropertyListing } from "../components/properties/available-property-listing";
import { FilterSearch } from "../components/filter-search";
import { getListingFilters } from "../guest.utils";

function AvailablePropertiesScreen() {
  const searchParams = useSearchParams();
  const filters = useMemo(() => getListingFilters(searchParams), [searchParams]);
  const hasFilters = Object.keys(filters).length > 0;

  return (
    <Container>
      <GeneralSpacer>
        <Container className="pb-16 pt-8">
          <Text variant="h3" tone="primary">
            Available properties
          </Text>
          <Container className="mt-6">
            <FilterSearch inAvailableProperties />
          </Container>
          <Text variant="body-sm" tone="primary" className="mb-6 mt-8">
            {hasFilters
              ? "Showing properties that match your preferences"
              : "Showing all available properties"}
          </Text>
          <AvailablePropertyListing filters={filters} />
        </Container>
      </GeneralSpacer>
    </Container>
  );
}

export default AvailablePropertiesScreen;
