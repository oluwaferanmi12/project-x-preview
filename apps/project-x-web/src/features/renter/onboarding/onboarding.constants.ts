import type { SelectOption } from "@repo/ui";
import type { RenterPreferences } from "./onboarding.types";

export const PREFERENCE_STEP_COUNT = 5;

// TODO: set to the "Find properties made for you" illustration once it is
// exported (e.g. "/renter/get-started-illustration.png" in /public).
export const GET_STARTED_ILLUSTRATION: string | null = null;

export const EMPTY_PREFERENCES: RenterPreferences = {
  stateId: "",
  lgaId: "",
  neighbourhood: "",
  propertyTypeIds: [],
  bedroomCount: "",
  rentRange: "",
  rentPaymentFrequency: "",
  amenityIds: [],
};

export const BEDROOM_OPTIONS: SelectOption[] = [
  { label: "1 bedroom", value: "1" },
  { label: "2 bedroom", value: "2" },
  { label: "3 bedroom", value: "3" },
  { label: "4 bedroom", value: "4" },
  { label: "Any", value: "" },
];

/** Rent bands; `value` is "min-max" in naira, with an open end left blank. */
export const RENT_RANGE_OPTIONS: SelectOption[] = [
  { label: "Below ₦500,000", value: "-500000" },
  { label: "₦500,000 - ₦1,000,000", value: "500000-1000000" },
  { label: "₦1,000,000 - ₦2,000,000", value: "1000000-2000000" },
  { label: "₦2,000,000 - ₦5,000,000", value: "2000000-5000000" },
  { label: "₦5,000,000 - ₦10,000,000", value: "5000000-10000000" },
  { label: "Above ₦10,000,000", value: "10000000-" },
];

export const PAYMENT_FREQUENCY_OPTIONS: SelectOption[] = [
  { label: "Monthly", value: "MONTHLY" },
  { label: "Bi-annually", value: "BIANNUAL" },
  { label: "Annually", value: "ANNUALLY" },
];
