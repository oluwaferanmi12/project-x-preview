"use client";

import Link from "next/link";
import { Button, Container, Input, Text } from "@repo/ui";
import { useRenterLogin } from "../hooks/useRenterAuth";
import { AuthHeader } from "../components/auth-header";
import { AuthFooterLink } from "../components/auth-footer-link";
import { GoogleAuthButton } from "../components/google-auth-button";
import { RENTER_AUTH_ROUTES } from "../renter-auth.constants";

export function RenterLoginScreen() {
  const { handleLogin, isPending, setPayload, payload, errors } =
    useRenterLogin();

  return (
    <>
      <AuthHeader
        title="Welcome back 👋"
        description="Log in to your account to continue."
      />

      <Container as="form" noValidate onSubmit={handleLogin}>
        <Input
          label="Email Address / Phone Number"
          placeholder="Enter your email or phone no"
          autoComplete="username"
          value={payload.email}
          error={errors.email}
          onChange={(e) => setPayload({ ...payload, email: e.target.value })}
        />
        <Input
          type="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={payload.password}
          error={errors.password}
          onChange={(e) => setPayload({ ...payload, password: e.target.value })}
        />
        <Container className="mb-6 flex justify-end">
          <Link href={RENTER_AUTH_ROUTES.forgotPassword}>
            <Text as="span" variant="action-label" tone="s500">
              Forgot password?
            </Text>
          </Link>
        </Container>
        <Button
          type="submit"
          fullWidth
          loading={isPending}
        >
          Log In
        </Button>
      </Container>

      <GoogleAuthButton
        label="Log in with Google"
        disabled={isPending}
        className="mt-4"
      />

      <AuthFooterLink
        prompt="Don't have an account?"
        linkText="Sign up"
        href={RENTER_AUTH_ROUTES.register}
        className="mt-8"
      />
    </>
  );
}
