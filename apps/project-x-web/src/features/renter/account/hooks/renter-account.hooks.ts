"use client";

import { useQuery } from "@tanstack/react-query";
import { getReviewedProperties } from "../services/renter-account.service";

export const useGetReviewedProperties = () =>
  useQuery({
    queryKey: ["renter-reviewed-properties"],
    queryFn: getReviewedProperties,
    meta: { errorTitle: "Could not load reviewed properties" },
  });
