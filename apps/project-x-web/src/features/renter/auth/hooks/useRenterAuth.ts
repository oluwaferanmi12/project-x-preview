"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { isValidEmail } from "@repo/utils";
import { useToast } from "@repo/ui";
import {
  useForgotPasswordOtpMutation,
  useForgotPasswordResetMutation,
  useForgotPasswordVerifyOtpMutation,
  useGenerateOtpMutation,
  useLoginMutation,
  useRegisterMutation,
  useVerifyEmailMutation,
} from "@/features/auth/hooks/auth.hooks";
import {
  DEFAULT_COUNTRY_CODE,
  OTP_RESEND_SECONDS,
  RENTER_AUTH_ROUTES,
  RENTER_HOME_ROUTE,
} from "../renter-auth.constants";
import {
  getPasswordError,
  getPasswordRules,
  isPasswordStrong,
  toInternationalPhone,
} from "../renter-auth.utils";
import { useCountdown } from "./useCountdown";

export type RenterRegisterForm = {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  password: string;
};

type RegisterErrors = Partial<Record<keyof RenterRegisterForm, string>>;

type LoginErrors = { email?: string; password?: string };

type VerifyAccountErrors = { otp?: string; otpMedium?: string };

const OTP_LENGTH = 6;

const withEmail = (route: string, email: string) =>
  `${route}?email=${encodeURIComponent(email)}`;

export const useRenterLogin = () => {
  const router = useRouter();
  const [payload, setPayload] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<LoginErrors>({});

  // Unverified users verify first; everyone else lands on the renter home.
  const { mutate, isPending } = useLoginMutation((data) => {
    if (!data.userResponse.isEmailVerified) {
      router.push(
        withEmail(RENTER_AUTH_ROUTES.verifyAccount, data.userResponse.email),
      );
      return;
    }
    router.replace(RENTER_HOME_ROUTE);
  });

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: LoginErrors = {};

    if (!payload.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!isValidEmail(payload.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!payload.password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    mutate({ email: payload.email.trim(), password: payload.password });
  };

  return { handleLogin, isPending, setPayload, payload, errors };
};

export const useRenterVerifyAccount = (forgotPassword?: boolean) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { show } = useToast();
  const email = decodeURIComponent(searchParams.get("email") ?? "");
  const [errors, setErrors] = useState<VerifyAccountErrors>({});
  const [otp, setOtpValue] = useState("");
  const countdown = useCountdown(OTP_RESEND_SECONDS);

  const { mutate, isPending } = useVerifyEmailMutation(() => {
    router.replace(RENTER_AUTH_ROUTES.accountCreated);
  });
  const { mutate: forgotPasswordMutate, isPending: forgotPasswordIsPending } =
    useForgotPasswordVerifyOtpMutation(() => {
      router.replace(
        `${RENTER_AUTH_ROUTES.createNewPassword}?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}`,
      );
    });

  const onCodeResent = () => {
    countdown.restart();
    show("Code sent", `A new code has been sent to ${email}.`, "success");
  };
  const { mutate: resendSignupOtp, isPending: isResendingSignup } =
    useGenerateOtpMutation(onCodeResent);
  const { mutate: resendRecoveryOtp, isPending: isResendingRecovery } =
    useForgotPasswordOtpMutation(onCodeResent);

  const setOtp = (value: string) => {
    setOtpValue(value);
    if (errors.otp) setErrors((prev) => ({ ...prev, otp: undefined }));
  };

  const isOtpComplete = new RegExp(`^\\d{${OTP_LENGTH}}$`).test(otp);

  const handleVerifyAccount = () => {
    const newErrors: VerifyAccountErrors = {};

    if (!isOtpComplete) {
      newErrors.otp = `OTP must be exactly ${OTP_LENGTH} digits.`;
    }
    if (!email) {
      newErrors.otpMedium = "Email is missing from the link.";
    } else if (!isValidEmail(email)) {
      newErrors.otpMedium = "The email in the link is invalid.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (forgotPassword) {
      forgotPasswordMutate({ otp, email });
    } else {
      mutate({ otp, email });
    }
  };

  const handleResendOtp = () => {
    if (countdown.isRunning || !email) return;
    if (forgotPassword) {
      resendRecoveryOtp(email);
    } else {
      resendSignupOtp(email);
    }
  };

  return {
    handleVerifyAccount,
    handleResendOtp,
    isPending: isPending || forgotPasswordIsPending,
    isResending: isResendingSignup || isResendingRecovery,
    resendIn: countdown.remaining,
    canResend: !countdown.isRunning,
    isOtpComplete,
    errors,
    email,
    setOtp,
  };
};

export const useRenterRegister = () => {
  const router = useRouter();
  const [userPayload, setUserPayload] = useState<RenterRegisterForm>({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: DEFAULT_COUNTRY_CODE,
    phoneNumber: "",
    password: "",
  });
  const [errorPayload, setErrorPayload] = useState<RegisterErrors>({});
  const { mutate, isPending } = useRegisterMutation(() => {
    router.replace(
      withEmail(RENTER_AUTH_ROUTES.verifyAccount, userPayload.email.trim()),
    );
  });

  const validateForm = (): boolean => {
    const errors: RegisterErrors = {};

    if (!userPayload.firstName.trim()) {
      errors.firstName = "First name is required";
    }
    if (!userPayload.lastName.trim()) {
      errors.lastName = "Last name is required";
    }
    if (!userPayload.email.trim()) {
      errors.email = "Email address is required";
    } else if (!isValidEmail(userPayload.email.trim())) {
      errors.email = "Please enter a valid email address";
    }

    const phoneDigits = userPayload.phoneNumber.replace(/\D/g, "");
    if (!phoneDigits) {
      errors.phoneNumber = "Phone number is required";
    } else if (!/^\d{7,11}$/.test(phoneDigits)) {
      errors.phoneNumber = "Please enter a valid phone number";
    }

    const passwordError = getPasswordError(userPayload.password);
    if (passwordError) errors.password = passwordError;

    setErrorPayload(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateUser = () => {
    if (!validateForm()) return;
    const { countryCode, phoneNumber, firstName, lastName, email, password } =
      userPayload;
    mutate({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
      phoneNumber: toInternationalPhone(countryCode, phoneNumber),
    });
  };

  const handleUpdateUserPayload = (
    field: keyof RenterRegisterForm,
    value: string,
  ) => {
    setUserPayload((prev) => ({ ...prev, [field]: value }));
    setErrorPayload((prev) => ({ ...prev, [field]: undefined }));
  };

  return {
    handleCreateUser,
    userPayload,
    errorPayload,
    handleUpdateUserPayload,
    isPending,
    passwordRules: getPasswordRules(userPayload.password),
  };
};

export const useRenterForgotPassword = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { mutate, isPending } = useForgotPasswordOtpMutation(() => {
    router.push(withEmail(RENTER_AUTH_ROUTES.forgotPasswordVerify, email.trim()));
  });

  const isEmailValid = isValidEmail(email.trim());

  const handleForgotPassword = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (!isEmailValid) return;
    mutate(email.trim());
  };

  return { setEmail, email, isEmailValid, handleForgotPassword, isPending };
};

export const useRenterCreateNewPassword = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = decodeURIComponent(searchParams.get("email") ?? "");
  const otp = decodeURIComponent(searchParams.get("otp") ?? "");
  const { mutate, isPending } = useForgotPasswordResetMutation(() => {
    router.replace(RENTER_AUTH_ROUTES.recoverySuccess);
  });
  const [newPassword, setNewPasswordValue] = useState("");
  const [error, setError] = useState("");

  const setNewPassword = (value: string) => {
    setNewPasswordValue(value);
    if (error) setError("");
  };

  const handleCreateNewPassword = (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    const passwordError = getPasswordError(newPassword);
    setError(passwordError);
    if (passwordError) return;

    // The design collects the password once; the API still expects both.
    mutate({ newPassword, confirmNewPassword: newPassword, email, otp });
  };

  return {
    newPassword,
    setNewPassword,
    handleCreateNewPassword,
    isPending,
    error,
    isPasswordValid: isPasswordStrong(newPassword),
    passwordRules: getPasswordRules(newPassword),
  };
};
