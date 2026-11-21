import Link from "next/link";
import { Text } from "@repo/ui";

type AuthFooterLinkProps = {
  prompt: string;
  linkText: string;
  href: string;
  className?: string;
};

export const AuthFooterLink = ({
  prompt,
  linkText,
  href,
  className,
}: AuthFooterLinkProps) => {
  return (
    <Text
      as="p"
      variant="body-sm"
      tone="primary"
      className={`text-center ${className ?? ""}`}
    >
      {prompt}{" "}
      <Link href={href}>
        <Text as="span" variant="action-label" tone="s500">
          {linkText}
        </Text>
      </Link>
    </Text>
  );
};
