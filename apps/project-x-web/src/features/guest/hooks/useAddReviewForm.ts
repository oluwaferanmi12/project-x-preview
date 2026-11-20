"use client";

import { useState } from "react";
import { REVIEW_CATEGORIES } from "../guest.constants";
import type { AddReviewPayload, ListingReview } from "../guest.types";
import { useAddListingReview } from "./guest.hooks";

type RatingField = (typeof REVIEW_CATEGORIES)[number]["field"];
type Ratings = Partial<Record<RatingField, number>>;

export const REVIEW_TEXT_MAX_LENGTH = 1000;

export const useAddReviewForm = (
  listingId: string,
  onAdded: (review: ListingReview) => void,
) => {
  const [ratings, setRatings] = useState<Ratings>({});
  const [reviewText, setReviewText] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const { mutate, isPending } = useAddListingReview(listingId, onAdded);

  const missing = REVIEW_CATEGORIES.filter(({ field }) => !ratings[field]).map(
    ({ field }) => field,
  );

  const setRating = (field: RatingField, value: number) =>
    setRatings((prev) => ({ ...prev, [field]: value }));

  const errorFor = (field: RatingField) =>
    showErrors && missing.includes(field) ? "Please choose a rating" : undefined;

  const handleSubmit = () => {
    if (missing.length > 0) {
      setShowErrors(true);
      return;
    }
    const scores = REVIEW_CATEGORIES.map(({ field }) => ratings[field] ?? 0);
    // The API wants an overall score; the design rates categories only.
    const overallRating = Math.round(
      scores.reduce((sum, score) => sum + score, 0) / scores.length,
    );

    const payload: AddReviewPayload = {
      overallRating,
      cleanlinessRating: ratings.cleanlinessRating ?? 0,
      communicationRating: ratings.communicationRating ?? 0,
      accuracyRating: ratings.accuracyRating ?? 0,
      valueForMoneyRating: ratings.valueForMoneyRating ?? 0,
      reviewText: reviewText.trim(),
    };
    mutate({ listingId, payload });
  };

  return {
    ratings,
    setRating,
    errorFor,
    reviewText,
    setReviewText,
    handleSubmit,
    isPending,
  };
};
