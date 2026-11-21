"use client";

import { useId } from "react";
import { Container, Input, Select, Text } from "@repo/ui";
import { COUNTRY_CODE_OPTIONS } from "../renter-auth.constants";

type PhoneNumberFieldProps = {
  label: string;
  countryCode: string;
  phoneNumber: string;
  onCountryCodeChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  error?: string;
  placeholder?: string;
};

export const PhoneNumberField = ({
  label,
  countryCode,
  phoneNumber,
  onCountryCodeChange,
  onPhoneNumberChange,
  error,
  placeholder = "Enter your phone number",
}: PhoneNumberFieldProps) => {
  const inputId = useId();

  return (
    <Container>
      <Container className="mb-2">
        <Text as="label" htmlFor={inputId} variant="body-sm" tone="primary">
          {label}
        </Text>
      </Container>
      <Container className="grid grid-cols-[120px_minmax(0,1fr)] items-start gap-2">
        <Select
          label="Country code"
          hideLabel
          aria-label="Country calling code"
          value={countryCode}
          options={COUNTRY_CODE_OPTIONS}
          onChange={(e) => onCountryCodeChange(e.target.value)}
        />
        <Input
          id={inputId}
          label={label}
          hideLabel
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder={placeholder}
          value={phoneNumber}
          error={error}
          onChange={(e) => onPhoneNumberChange(e.target.value)}
        />
      </Container>
    </Container>
  );
};
