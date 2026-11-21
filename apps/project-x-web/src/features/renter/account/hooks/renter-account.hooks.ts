"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getReviewedProperties,
  getSavedProperties,
} from "../services/renter-account.service";

export const useGetSavedProperties = () =>
  useQuery({
    queryKey: ["renter-saved-properties"],
    queryFn: getSavedProperties,
    meta: { errorTitle: "Could not load saved properties" },
  });

export const useGetReviewedProperties = () =>
  useQuery({
    queryKey: ["renter-reviewed-properties"],
    queryFn: getReviewedProperties,
    meta: { errorTitle: "Could not load reviewed properties" },
  });
