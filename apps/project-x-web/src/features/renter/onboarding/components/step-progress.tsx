import { Container, Text } from "@repo/ui";

export const StepProgress = ({
  current,
  total,
}: {
  current: number;
  total: number;
}) => {
  return (
    <Container
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current}
      aria-label={`Step ${current} of ${total}`}
      className="mb-10 flex items-center gap-2"
    >
      {Array.from({ length: total }, (_, index) => (
        <Container
          key={index}
          className={`h-1 flex-1 rounded-full transition-colors ${index < current ? "bg-s300" : "bg-line"}`}
        />
      ))}
      <Text as="span" variant="body-xs" tone="primary" className="ml-2">
        {current}/{total}
      </Text>
    </Container>
  );
};
