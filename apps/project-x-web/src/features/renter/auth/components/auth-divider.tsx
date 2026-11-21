import { Container, Text } from "@repo/ui";

export const AuthDivider = ({ label = "or" }: { label?: string }) => {
  return (
    <Container role="separator" className="my-4 flex items-center gap-3">
      <Container className="h-px flex-1 bg-line" />
      <Text as="span" variant="body-xs" tone="primary">
        {label}
      </Text>
      <Container className="h-px flex-1 bg-line" />
    </Container>
  );
};
