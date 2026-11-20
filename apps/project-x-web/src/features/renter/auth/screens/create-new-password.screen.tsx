"use client";

import { Button, Container, Input } from "@repo/ui";
import { useRenterCreateNewPassword } from "../hooks/useRenterAuth";
import { AuthHeader } from "../components/auth-header";
import { PasswordRequirements } from "../components/password-requirements";

export function RenterCreateNewPasswordScreen() {
  const {
    newPassword,
    setNewPassword,
    handleCreateNewPassword,
    isPending,
    error,
    isPasswordValid,
    passwordRules,
  } = useRenterCreateNewPassword();

  return (
    <>
      <AuthHeader
        title="Create a new password 🔑"
        description="A new password is needed to secure your account"
      />

      <Container as="form" noValidate onSubmit={handleCreateNewPassword}>
        <Input
          type="password"
          label="New Password"
          placeholder="Enter your password"
          autoComplete="new-password"
          value={newPassword}
          error={error}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <PasswordRequirements rules={passwordRules} />
        <Button
          type="submit"
          fullWidth
          loading={isPending}
          variant={isPasswordValid ? "primary" : "disabled"}
        >
          Create Password
        </Button>
      </Container>
    </>
  );
}
