"use client";

import type { ComponentType } from "react";
import { usePreferencesFlow } from "../hooks/usePreferencesFlow";
import { StepProgress } from "../components/step-progress";
import { StepActions } from "../components/step-actions";
import { SkipPrompt } from "../components/skip-prompt";
import { LocationStep } from "../components/steps/location-step";
import { PropertyTypeStep } from "../components/steps/property-type-step";
import { BedroomStep } from "../components/steps/bedroom-step";
import { BudgetStep } from "../components/steps/budget-step";
import { AmenitiesStep } from "../components/steps/amenities-step";
import type { StepProps } from "../components/steps/step.types";

const STEPS: ComponentType<StepProps>[] = [
  LocationStep,
  PropertyTypeStep,
  BedroomStep,
  BudgetStep,
  AmenitiesStep,
];

export function PreferencesScreen() {
  const {
    step,
    totalSteps,
    isFirstStep,
    isLastStep,
    preferences,
    updatePreferences,
    handleNext,
    handleBack,
  } = usePreferencesFlow();

  const CurrentStep = STEPS[step - 1];

  return (
    <>
      <StepProgress current={step} total={totalSteps} />
      <CurrentStep preferences={preferences} onChange={updatePreferences} />
      <StepActions
        nextLabel={
          isLastStep ? "View matching properties" : isFirstStep ? "Continue" : "Next"
        }
        onNext={handleNext}
        onBack={isFirstStep ? undefined : handleBack}
      />
      {isLastStep ? null : <SkipPrompt />}
    </>
  );
}
