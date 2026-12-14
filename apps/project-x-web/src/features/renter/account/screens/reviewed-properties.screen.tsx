"use client";

import { OutlineStar } from "@repo/icons";
import { PropertyCollection } from "@/features/general/components/property-collection";
import { useGetReviewedProperties } from "../hooks/renter-account.hooks";

export function ReviewedPropertiesScreen() {
  const { data, isLoading, isError } = useGetReviewedProperties();

  return (
    <PropertyCollection
      title="Reviewed properties"
      properties={data}
      isLoading={isLoading}
      isError={isError}
      emptyIcon={<OutlineStar size={48} />}
      emptyTitle="No reviewed properties yet"
      emptyDescription="Properties you review will show up here."
    />
  );
}
