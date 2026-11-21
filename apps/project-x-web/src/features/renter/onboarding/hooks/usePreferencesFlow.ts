"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRenterPreferencesStore } from "@/store/useRenterPreferencesStore";
import { RENTER_EXPLORE_ROUTE } from "@/features/renter/auth/renter-auth.constants";
import { PREFERENCE_STEP_COUNT } from "../onboarding.constants";
import { toListingSearchParams } from "../onboarding.utils";

export const usePreferencesFlow = () => {
  const router = useRouter();
  const preferences = useRenterPreferencesStore((s) => s.preferences);
  const updatePreferences = useRenterPreferencesStore(
    (s) => s.updatePreferences,
  );
  const [step, setStep] = useState(1);

  const isFirstStep = step === 1;
  const isLastStep = step === PREFERENCE_STEP_COUNT;

  const goTo = (next: number) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const viewMatchingProperties = () => {
    const query = toListingSearchParams(preferences).toString();
    router.push(query ? `${RENTER_EXPLORE_ROUTE}?${query}` : RENTER_EXPLORE_ROUTE);
  };

  const handleNext = () =>
    isLastStep ? viewMatchingProperties() : goTo(step + 1);

  const handleBack = () => {
    if (!isFirstStep) goTo(step - 1);
  };

  return {
    step,
    totalSteps: PREFERENCE_STEP_COUNT,
    isFirstStep,
    isLastStep,
    preferences,
    updatePreferences,
    handleNext,
    handleBack,
  };
};
