import { Col, Row } from "antd";
import { OptionCheckbox, toggleValue } from "./option-checkbox";

export const COUNT_OPTIONS = [1, 2, 3, 4, 5];

/** "Any" plus 1–5, for picking bedroom, bathroom or toilet counts. */
export const CountOptions = ({
  value,
  onChange,
  colSpan = 8,
}: {
  value: number[];
  onChange: (value: number[]) => void;
  /** antd column span on large screens. */
  colSpan?: number;
}) => (
  <Row gutter={[16, 16]}>
    <Col lg={colSpan} xs={12}>
      <OptionCheckbox
        label="Any"
        checked={value.length === 0}
        onChange={() => onChange([])}
      />
    </Col>
    {COUNT_OPTIONS.map((count) => (
      <Col key={count} lg={colSpan} xs={12}>
        <OptionCheckbox
          label={String(count)}
          checked={value.includes(count)}
          onChange={() => onChange(toggleValue(value, count))}
        />
      </Col>
    ))}
  </Row>
);
