import { GoogleIcon } from "@repo/icons";
import { Button, Text } from "@repo/ui";
import { startGoogleAuth } from "../renter-auth.utils";

type GoogleAuthButtonProps = {
  label: string;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
};

export const GoogleAuthButton = ({
  label,
  loading = false,
  disabled = false,
  className,
}: GoogleAuthButtonProps) => {
  return (
    <Button
      type="button"
      variant="muted"
      fullWidth
      loading={loading}
      disabled={loading || disabled}
      onClick={startGoogleAuth}
      leftIcon={<GoogleIcon className="text-secondary" />}
      className={`rounded-xl border border-line ${className ?? ""}`}
    >
      <Text as="span" variant="action-button" tone="primary">
        {label}
      </Text>
    </Button>
  );
};
