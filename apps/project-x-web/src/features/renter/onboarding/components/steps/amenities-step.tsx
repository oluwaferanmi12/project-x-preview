import { Container, MultiSelect, Text } from "@repo/ui";
import { NumberHeader } from "@/features/home-owner/properties/components/nuggets/number-header";
import { useGetAmenities } from "@/features/home-owner/properties/hooks/property.hook";
import type { StepProps } from "./step.types";

export const AmenitiesStep = ({ preferences, onChange }: StepProps) => {
  const { data: amenities, isLoading } = useGetAmenities();

  return (
    <>
      <NumberHeader serialNo="6" text="Which amenities matter to you?" />
      <Container className="mt-6">
        {isLoading ? (
          <Text variant="body-sm" tone="secondary">
            Loading amenities...
          </Text>
        ) : (
          <MultiSelect
            options={(amenities ?? []).map((amenity) => ({
              label: amenity.name,
              value: amenity.id,
              icon: amenity.imageUrl,
            }))}
            value={preferences.amenityIds}
            onChange={(amenityIds) => onChange({ amenityIds })}
          />
        )}
      </Container>
    </>
  );
};
