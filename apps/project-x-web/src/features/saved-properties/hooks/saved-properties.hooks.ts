"use client";

import { useQuery } from "@tanstack/react-query";
import { getSavedProperties } from "../services/saved-properties.service";

export const useGetSavedProperties = () =>
  useQuery({
    queryKey: ["saved-properties"],
    queryFn: getSavedProperties,
    meta: { errorTitle: "Could not load saved properties" },
  });
