"use client";

import { ArrowRight } from "@repo/icons";
import { Button, Container, Input } from "@repo/ui";
import { useRenterForgotPassword } from "../hooks/useRenterAuth";
import { AuthHeader } from "../components/auth-header";
import { AuthFooterLink } from "../components/auth-footer-link";
import { RENTER_AUTH_ROUTES } from "../renter-auth.constants";

export function RenterForgotPasswordScreen() {
  const { setEmail, email, isEmailValid, handleForgotPassword, isPending } =
    useRenterForgotPassword();

  return (
    <>
      <AuthHeader
        title="Recover your account 🔍"
        description="Enter your email address, we will send a 6-digit code"
      />

      <Container as="form" noValidate onSubmit={handleForgotPassword}>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button
          type="submit"
          fullWidth
          loading={isPending}
          variant={isEmailValid ? "primary" : "disabled"}
          rightIcon={<ArrowRight size={14} />}
          className="mt-2"
        >
          Send Code
        </Button>
      </Container>

      <AuthFooterLink
        prompt="Don't have an account?"
        linkText="Sign up"
        href={RENTER_AUTH_ROUTES.register}
        className="mt-8"
      />
    </>
  );
}
