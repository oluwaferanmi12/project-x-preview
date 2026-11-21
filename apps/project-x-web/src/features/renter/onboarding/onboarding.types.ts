import type { RentPaymentFrequency } from "@/features/home-owner/properties/types/property.types";

/** Answers from the renter "Get Started" questionnaire. Every field is optional. */
export interface RenterPreferences {
  stateId: string;
  lgaId: string;
  neighbourhood: string;
  propertyTypeIds: string[];
  /** Bedroom count as a string ("1".."4"), or "" for any. */
  bedroomCount: string;
  /** Key into RENT_RANGE_OPTIONS, or "" for no preference. */
  rentRange: string;
  rentPaymentFrequency: RentPaymentFrequency | "";
  amenityIds: string[];
}
