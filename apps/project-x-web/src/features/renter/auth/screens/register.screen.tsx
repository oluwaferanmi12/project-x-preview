"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { Button, Container, Input, Text } from "@repo/ui";
import { useRenterRegister } from "../hooks/useRenterAuth";
import { AuthHeader } from "../components/auth-header";
import { AuthDivider } from "../components/auth-divider";
import { AuthFooterLink } from "../components/auth-footer-link";
import { GoogleAuthButton } from "../components/google-auth-button";
import { PasswordRequirements } from "../components/password-requirements";
import { PhoneNumberField } from "../components/phone-number-field";
import { RENTER_AUTH_ROUTES } from "../renter-auth.constants";

export function RenterRegisterScreen() {
  const {
    handleCreateUser,
    userPayload,
    errorPayload,
    handleUpdateUserPayload,
    isPending,
    passwordRules,
  } = useRenterRegister();

  return (
    <>
      <AuthHeader title="Set up your account" />

      <GoogleAuthButton label="Sign up with Google" disabled={isPending} />
      <AuthDivider />

      <Container
        as="form"
        noValidate
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          handleCreateUser();
        }}
      >
        <Container className="flex flex-col sm:flex-row sm:gap-4">
          <Input
            label="First Name"
            placeholder="Enter first name"
            autoComplete="given-name"
            value={userPayload.firstName}
            error={errorPayload.firstName}
            onChange={({ target }) =>
              handleUpdateUserPayload("firstName", target.value)
            }
          />
          <Input
            label="Last Name"
            placeholder="Enter last name"
            autoComplete="family-name"
            value={userPayload.lastName}
            error={errorPayload.lastName}
            onChange={({ target }) =>
              handleUpdateUserPayload("lastName", target.value)
            }
          />
        </Container>
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          value={userPayload.email}
          error={errorPayload.email}
          onChange={({ target }) => handleUpdateUserPayload("email", target.value)}
        />
        <PhoneNumberField
          label="Phone Number"
          countryCode={userPayload.countryCode}
          phoneNumber={userPayload.phoneNumber}
          error={errorPayload.phoneNumber}
          onCountryCodeChange={(value) =>
            handleUpdateUserPayload("countryCode", value)
          }
          onPhoneNumberChange={(value) =>
            handleUpdateUserPayload("phoneNumber", value)
          }
        />
        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="new-password"
          value={userPayload.password}
          error={errorPayload.password}
          onChange={({ target }) =>
            handleUpdateUserPayload("password", target.value)
          }
        />
        <PasswordRequirements rules={passwordRules} />

        <Text
          as="p"
          variant="body-sm"
          tone="primary"
          className="mx-auto mb-6 max-w-80 text-center leading-relaxed"
        >
          By continuing you agree to our{" "}
          <Link href="/terms-of-use">
            <Text as="span" variant="action-label" tone="s500">
              Terms of Use
            </Text>
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy">
            <Text as="span" variant="action-label" tone="s500">
              Privacy Policy
            </Text>
          </Link>
        </Text>

        <Button type="submit" loading={isPending} fullWidth>
          Create Account
        </Button>
      </Container>

      <AuthFooterLink
        prompt="You have an account?"
        linkText="Log in"
        href={RENTER_AUTH_ROUTES.login}
        className="mt-8"
      />
    </>
  );
}
