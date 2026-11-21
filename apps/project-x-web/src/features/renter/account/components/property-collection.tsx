"use client";

import { useDeferredValue, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon } from "@repo/icons";
import { Button, Container, GeneralSpacer, Input, Text } from "@repo/ui";
import type { GuestPropertyListing } from "@/features/guest/guest.types";
import { PropertyListingCard } from "@/features/guest/components/homepage/property-listing-card";
import { PropertyCardSkeleton } from "@/features/home-owner/properties/components/property-card-skeleton";
import { RENTER_EXPLORE_ROUTE } from "@/features/renter/auth/renter-auth.constants";

const GRID_CLASS =
  "grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4";
const SKELETON_COUNT = 8;

const searchableText = (property: GuestPropertyListing) =>
  [
    property.neighbourhood,
    property.lgaName,
    property.stateName,
    property.propertyTypeName,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

type PropertyCollectionProps = {
  title: string;
  properties: GuestPropertyListing[] | undefined;
  isLoading: boolean;
  isError: boolean;
  emptyIcon: ReactNode;
  emptyTitle: string;
  emptyDescription: string;
};

/** A titled, searchable grid of property cards (saved / reviewed lists). */
export const PropertyCollection = ({
  title,
  properties,
  isLoading,
  isError,
  emptyIcon,
  emptyTitle,
  emptyDescription,
}: PropertyCollectionProps) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(() => {
    const term = deferredQuery.trim().toLowerCase();
    const list = properties ?? [];
    return term ? list.filter((p) => searchableText(p).includes(term)) : list;
  }, [properties, deferredQuery]);

  const hasAny = (properties?.length ?? 0) > 0;

  return (
    <GeneralSpacer>
      <Container className="pb-16 pt-8">
        <Container className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Text as="h1" variant="h3" tone="primary">
            {title}
          </Text>
          <Container className="w-full sm:max-w-77">
            <Input
              label="Search property"
              hideLabel
              type="search"
              placeholder="Search property..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leftIcon={<SearchIcon size={18} />}
              disabled={!hasAny}
            />
          </Container>
        </Container>

        {isLoading ? (
          <Container className={GRID_CLASS}>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <PropertyCardSkeleton key={index} />
            ))}
          </Container>
        ) : visible.length > 0 ? (
          <Container className={GRID_CLASS}>
            {visible.map((property) => (
              <PropertyListingCard key={property.id} property={property} />
            ))}
          </Container>
        ) : (
          <Container className="flex flex-col items-center justify-center py-20 text-center">
            <Container className="text-secondary">{emptyIcon}</Container>
            <Text variant="action-label" tone="primary" className="mt-4">
              {isError
                ? "We couldn't load your properties right now."
                : hasAny
                  ? `No properties match "${deferredQuery.trim()}".`
                  : emptyTitle}
            </Text>
            {!isError && !hasAny ? (
              <Text variant="body-sm" tone="secondary" className="mt-2 max-w-80">
                {emptyDescription}
              </Text>
            ) : null}
            {!hasAny ? (
              <Button className="mt-5" onClick={() => router.push(RENTER_EXPLORE_ROUTE)}>
                Browse properties
              </Button>
            ) : null}
          </Container>
        )}
      </Container>
    </GeneralSpacer>
  );
};
