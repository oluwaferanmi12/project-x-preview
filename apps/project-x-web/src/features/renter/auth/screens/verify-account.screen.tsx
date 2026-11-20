"use client";

import type { FormEvent } from "react";
import { ArrowRight } from "@repo/icons";
import { Button, Container, OtpField, Text } from "@repo/ui";
import { useRenterVerifyAccount } from "../hooks/useRenterAuth";
import { AuthHeader } from "../components/auth-header";

export function RenterVerifyAccountScreen({
  forgotPassword,
}: {
  forgotPassword?: boolean;
}) {
  const {
    handleVerifyAccount,
    handleResendOtp,
    isPending,
    isResending,
    resendIn,
    canResend,
    isOtpComplete,
    errors,
    email,
    setOtp,
  } = useRenterVerifyAccount(forgotPassword);

  return (
    <>
      <AuthHeader
        title={`Verify your account ${forgotPassword ? "🔍" : "🔐"}`}
        description="Enter the 6-digit code sent to your email address,"
      >
        <Text as="p" variant="body-sm" tone="primary" className="mt-2 break-all">
          {email}
        </Text>
        {errors.otpMedium ? (
          <Text as="p" variant="body-sm" tone="danger" className="mt-2">
            {errors.otpMedium}
          </Text>
        ) : null}
      </AuthHeader>

      <Container
        as="form"
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          handleVerifyAccount();
        }}
      >
        <OtpField name="otp" onChange={setOtp} error={errors.otp} />
        <Button
          type="submit"
          fullWidth
          loading={isPending}
          variant={isOtpComplete ? "primary" : "disabled"}
          rightIcon={<ArrowRight size={14} />}
          className="mt-6"
        >
          Verify Account
        </Button>
      </Container>

      <Container className="mt-8 flex items-center justify-center gap-1">
        <Text as="span" variant="body-sm" tone="primary">
          Yet to receive the code?
        </Text>
        <Text
          as="button"
          type="button"
          variant="action-label"
          tone="s500"
          disabled={!canResend || isResending}
          onClick={handleResendOtp}
          className="cursor-pointer disabled:cursor-not-allowed"
        >
          {isResending
            ? "Sending..."
            : canResend
              ? "Resend code"
              : `Resend in ${resendIn}s`}
        </Text>
      </Container>
    </>
  );
}
