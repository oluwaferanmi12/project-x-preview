import { Button, Container, Text } from "@repo/ui";

type AuthStatusProps = {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
};

// Centered confirmation state used at the end of an auth flow.
export const AuthStatus = ({
  title,
  description,
  actionLabel,
  onAction,
}: AuthStatusProps) => {
  return (
    <Container className="flex flex-1 flex-col items-center justify-center text-center">
      <Container className="max-w-70">
        <Text as="h1" variant="h3" tone="primary">
          {title}
        </Text>
      </Container>
      <Text as="p" variant="body-sm" tone="secondary" className="mt-2">
        {description}
      </Text>
      <Button fullWidth className="mt-6" onClick={onAction}>
        {actionLabel}
      </Button>
    </Container>
  );
};
