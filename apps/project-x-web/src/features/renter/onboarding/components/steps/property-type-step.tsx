import { Container, Text } from "@repo/ui";
import { NumberHeader } from "@/features/home-owner/properties/components/nuggets/number-header";
import { useGetPropertyTypes } from "@/features/home-owner/properties/hooks/property.hook";
import { OptionRow } from "../option-row";
import type { StepProps } from "./step.types";

export const PropertyTypeStep = ({ preferences, onChange }: StepProps) => {
  const { data: propertyTypes, isLoading } = useGetPropertyTypes();

  const toggle = (id: string, checked: boolean) =>
    onChange({
      propertyTypeIds: checked
        ? [...preferences.propertyTypeIds, id]
        : preferences.propertyTypeIds.filter((typeId) => typeId !== id),
    });

  return (
    <>
      <NumberHeader serialNo="2" text="What kind of property are you looking for?" />
      <Container className="mt-6 flex flex-col gap-3">
        {isLoading ? (
          <Text variant="body-sm" tone="secondary">
            Loading property types...
          </Text>
        ) : (
          (propertyTypes ?? []).map((type) => (
            <OptionRow
              key={type.id}
              label={type.name}
              checked={preferences.propertyTypeIds.includes(type.id)}
              onChange={(checked) => toggle(type.id, checked)}
            />
          ))
        )}
      </Container>
    </>
  );
};
