"use client";

import { BookmarkIcon } from "@repo/icons";
import { PropertyCollection } from "@/features/general/components/property-collection";
import { useGetSavedProperties } from "../hooks/saved-properties.hooks";

export function SavedPropertiesScreen() {
  const { data, isLoading, isError } = useGetSavedProperties();

  return (
    <PropertyCollection
      title="Saved properties"
      properties={data}
      isLoading={isLoading}
      isError={isError}
      emptyIcon={<BookmarkIcon size={48} />}
      emptyTitle="No saved properties yet"
      emptyDescription="Tap the bookmark on any property to save it here for later."
    />
  );
}
