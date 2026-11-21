"use client";

import {
  BathIcon,
  BedIcon,
  Location,
  PriceIcon,
  PropertyIcon,
  SearchIcon,
} from "@repo/icons";
import { Button, Container, Popover, SelectTrigger } from "@repo/ui";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useGetLGA,
  useGetStates,
} from "@/features/general/hooks/general.hooks";
import { useGetPropertyTypes } from "@/features/home-owner/properties/hooks/property.hook";
import type { AvailablePropertyFilters } from "../guest.types";
import { filtersToSearchParams } from "../guest.utils";
import { LocationPanel } from "./panels/location-panel";
import { PropertyPanel } from "./panels/property-panel";
import { BedroomPanel } from "./panels/bedroom-pannel";
import { RentPanel } from "./panels/rent-panel";
import { BathroomPanel } from "./panels/bathroon-panel";

type Filter = "location" | "property" | "bedroom" | "rent" | "bathroom";

// Lets each field shrink in the row so long labels truncate instead of
// pushing the Search button off the edge.
const FIELD_CLASS = "min-w-0";

const compactNaira = new Intl.NumberFormat("en-NG", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const rentLabel = ({ minRent, maxRent }: AvailablePropertyFilters) => {
  const min = minRent !== undefined && `₦${compactNaira.format(minRent)}`;
  const max = maxRent !== undefined && `₦${compactNaira.format(maxRent)}`;
  if (min && max) return `${min} – ${max}`;
  if (min) return `From ${min}`;
  if (max) return `Up to ${max}`;
  return "Rent";
};

const countsLabel = (counts: number[] | undefined, noun: string) =>
  counts?.length
    ? `${[...counts].sort((a, b) => a - b).join(", ")} ${noun}`
    : undefined;

export const FilterSearch = ({
  inAvailableProperties,
  initialFilters = {},
}: {
  inAvailableProperties?: boolean;
  /** Filters already in the URL, so the fields show what's being searched. */
  initialFilters?: AvailablePropertyFilters;
}) => {
  const router = useRouter();
  const [openFilter, setOpenFilter] = useState<Filter | null>(null);
  const [filters, setFilters] = useState(initialFilters);

  // Only used to turn the selected ids into names for the field labels.
  const { data: states } = useGetStates();
  const { data: lgas } = useGetLGA(filters.stateId ?? "");
  const { data: propertyTypes } = useGetPropertyTypes();

  const handleOpenChange = (filter: Filter) => (open: boolean) => {
    setOpenFilter(open ? filter : null);
  };

  const search = (next: AvailablePropertyFilters) => {
    const query = filtersToSearchParams(next).toString();
    router.push(`/available-properties${query ? `?${query}` : ""}`, {
      // Stay where you are when refining results on the same page.
      scroll: !inAvailableProperties,
    });
  };

  // On the available properties page each Apply searches straight away; on
  // the homepage the choices are collected until Search is clicked.
  const applyFilter = (updates: AvailablePropertyFilters) => {
    const next = { ...filters, ...updates };
    setFilters(next);
    setOpenFilter(null);
    if (inAvailableProperties) search(next);
  };

  const locationLabel =
    [
      filters.neighbourhood,
      lgas?.find((lga) => lga.id === filters.lgaId)?.name,
      states?.find((state) => state.id === filters.stateId)?.name,
    ]
      .filter(Boolean)
      .join(", ") || "Location";

  const selectedTypes = filters.propertyTypeIds ?? [];
  const propertyLabel =
    selectedTypes.length === 1
      ? (propertyTypes?.find((type) => type.id === selectedTypes[0])?.name ??
        "1 property type")
      : selectedTypes.length > 1
        ? `${selectedTypes.length} property types`
        : "Property type";

  const bathroomLabel =
    [
      countsLabel(filters.bathroomCounts, "bath"),
      countsLabel(filters.toiletCounts, "toilet"),
    ]
      .filter(Boolean)
      .join(" · ") || "Bath/Toilet";

  return (
    <Container
      className={`bg-surface p-2 ${inAvailableProperties ? "rounded-2xl" : "rounded-3xl"} w-full flex lg:flex-row flex-col gap-2.5 shadow-[0px_18px_88px_-4px_#18274B24,0px_8px_28px_-6px_#18274B1F]`}
    >
      <Popover
        className={FIELD_CLASS}
        open={openFilter === "location"}
        onOpenChange={handleOpenChange("location")}
        trigger={
          <SelectTrigger
            label={locationLabel}
            leftIcon={<Location size={20} />}
            className="text-s300"
            open={openFilter === "location"}
          />
        }
      >
        <LocationPanel
          value={{
            stateId: filters.stateId,
            lgaId: filters.lgaId,
            neighbourhood: filters.neighbourhood,
          }}
          onApply={applyFilter}
        />
      </Popover>
      <Popover
        className={FIELD_CLASS}
        open={openFilter === "property"}
        onOpenChange={handleOpenChange("property")}
        trigger={
          <SelectTrigger
            label={propertyLabel}
            leftIcon={<PropertyIcon size={20} />}
            className="text-s300"
            open={openFilter === "property"}
          />
        }
      >
        <PropertyPanel
          value={selectedTypes}
          onApply={(propertyTypeIds) => applyFilter({ propertyTypeIds })}
        />
      </Popover>
      <Popover
        className={FIELD_CLASS}
        open={openFilter === "bedroom"}
        onOpenChange={handleOpenChange("bedroom")}
        trigger={
          <SelectTrigger
            label={countsLabel(filters.bedroomCounts, "bedroom") ?? "Bedroom"}
            leftIcon={<BedIcon size={20} />}
            className="text-s300"
            open={openFilter === "bedroom"}
          />
        }
      >
        <BedroomPanel
          value={filters.bedroomCounts ?? []}
          onApply={(bedroomCounts) => applyFilter({ bedroomCounts })}
        />
      </Popover>
      {inAvailableProperties && (
        <Popover
          className={FIELD_CLASS}
          open={openFilter === "bathroom"}
          onOpenChange={handleOpenChange("bathroom")}
          trigger={
            <SelectTrigger
              label={bathroomLabel}
              leftIcon={<BathIcon size={20} />}
              className="text-s300"
              open={openFilter === "bathroom"}
            />
          }
        >
          <BathroomPanel
            value={{
              bathroomCounts: filters.bathroomCounts ?? [],
              toiletCounts: filters.toiletCounts ?? [],
            }}
            onApply={applyFilter}
          />
        </Popover>
      )}
      <Popover
        className={FIELD_CLASS}
        open={openFilter === "rent"}
        onOpenChange={handleOpenChange("rent")}
        trigger={
          <SelectTrigger
            label={rentLabel(filters)}
            leftIcon={<PriceIcon size={20} />}
            className="text-s300"
            open={openFilter === "rent"}
          />
        }
      >
        <RentPanel
          value={{ minRent: filters.minRent, maxRent: filters.maxRent }}
          onApply={applyFilter}
        />
      </Popover>
      <Button
        className="lg:py-0"
        aria-label="Search properties"
        leftIcon={<SearchIcon size={20} className="text-inverted" />}
        onClick={() => search(filters)}
      >
        <Container className="lg:hidden" as="span">
          Search
        </Container>
      </Button>
    </Container>
  );
};
