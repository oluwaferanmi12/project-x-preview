import { create } from "zustand";
import { persist } from "zustand/middleware";
import { EMPTY_PREFERENCES } from "@/features/renter/onboarding/onboarding.constants";
import type { RenterPreferences } from "@/features/renter/onboarding/onboarding.types";

interface RenterPreferencesState {
  preferences: RenterPreferences;
  updatePreferences: (updates: Partial<RenterPreferences>) => void;
  resetPreferences: () => void;
}

// No preferences endpoint exists yet, so answers persist on the device and
// are applied as listing filters.
export const useRenterPreferencesStore = create<RenterPreferencesState>()(
  persist(
    (set) => ({
      preferences: EMPTY_PREFERENCES,
      updatePreferences: (updates) =>
        set((state) => ({
          preferences: { ...state.preferences, ...updates },
        })),
      resetPreferences: () => set({ preferences: EMPTY_PREFERENCES }),
    }),
    { name: "renter-preferences" },
  ),
);
