import type { ReactNode } from "react";
import { Container, Text } from "@repo/ui";

type AuthHeaderProps = {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
};

export const AuthHeader = ({ title, description, children }: AuthHeaderProps) => {
  return (
    <Container as="header" className="mb-6">
      <Text as="h1" variant="h3" tone="primary">
        {title}
      </Text>
      {description ? (
        <Text as="p" variant="body-sm" tone="secondary" className="mt-2">
          {description}
        </Text>
      ) : null}
      {children}
    </Container>
  );
};
