import { useState } from "react";
import { Button, Container, Text } from "@repo/ui";
import { Col, Row } from "antd";
import { Check } from "@repo/icons";
import { useGetPropertyTypes } from "@/features/home-owner/properties/hooks/property.hook";
import { FilterPanel } from "./filter-panel";
import { OptionCheckbox, toggleValue } from "./option-checkbox";

export const PropertyPanel = ({
  value,
  onApply,
}: {
  value: string[];
  onApply: (value: string[]) => void;
}) => {
  const [selected, setSelected] = useState(value);
  const { data: propertyTypes, isLoading } = useGetPropertyTypes();

  return (
    <FilterPanel size="large">
      <Container className="mb-4">
        <Text variant="h5" tone="primary">
          Select a property type
        </Text>
      </Container>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          {/* "Any" is simply nothing selected. */}
          <OptionCheckbox
            label="Any"
            checked={selected.length === 0}
            onChange={() => setSelected([])}
          />
        </Col>
        {isLoading && (
          <Col xs={24} lg={12}>
            <Container className="h-12 animate-pulse rounded-lg bg-muted" />
          </Col>
        )}
        {propertyTypes?.map((type) => (
          <Col key={type.id} xs={24} lg={12}>
            <OptionCheckbox
              label={type.name}
              checked={selected.includes(type.id)}
              onChange={() => setSelected(toggleValue(selected, type.id))}
            />
          </Col>
        ))}
      </Row>
      <Container className="mt-4">
        <Button
          variant="secondary"
          rightIcon={<Check size={20} className="text-inverted" />}
          className="w-full"
          onClick={() => onApply(selected)}
        >
          Apply
        </Button>
      </Container>
    </FilterPanel>
  );
};
