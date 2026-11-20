"use client";

import type { FormEvent } from "react";
import { AddIcon } from "@repo/icons";
import { Button, Container, Text, Textarea } from "@repo/ui";
import { REVIEW_CATEGORIES } from "../../guest.constants";
import type { ListingReview } from "../../guest.types";
import {
  REVIEW_TEXT_MAX_LENGTH,
  useAddReviewForm,
} from "../../hooks/useAddReviewForm";
import { ModalOverlay } from "./modal-overlay";
import { RatingScale } from "./rating-scale";

type AddReviewModalProps = {
  listingId: string;
  onClose: () => void;
  onAdded: (review: ListingReview) => void;
};

// Rendered only while open, so each review starts from a blank form.
export const AddReviewModal = ({
  listingId,
  onClose,
  onAdded,
}: AddReviewModalProps) => {
  const {
    ratings,
    setRating,
    errorFor,
    reviewText,
    setReviewText,
    handleSubmit,
    isPending,
  } = useAddReviewForm(listingId, onAdded);

  return (
    <ModalOverlay
      onClose={isPending ? () => {} : onClose}
      label="Add a review"
      className="flex items-center justify-center bg-primary/60 p-4"
    >
      <Container
        className="absolute inset-0"
        aria-hidden="true"
        onClick={isPending ? undefined : onClose}
      />
      <Container
        as="form"
        noValidate
        aria-labelledby="add-review-title"
        onSubmit={(e: FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="relative flex max-h-full w-full max-w-105 flex-col overflow-hidden rounded-2xl bg-surface"
      >
        <Container className="mx-3.5 border-b border-line py-4">
          <Text as="h2" id="add-review-title" variant="h4" tone="primary">
            Add a review
          </Text>
        </Container>

        <Container className="flex-1 overflow-y-auto px-3.5 py-5">
          <Container className="flex flex-col gap-5">
            {REVIEW_CATEGORIES.map(({ field, question }) => (
              <RatingScale
                key={field}
                label={question}
                value={ratings[field]}
                onChange={(value) => setRating(field, value)}
                error={errorFor(field)}
              />
            ))}
          </Container>

          <Container className="my-5 h-px bg-line" />

          <Textarea
            label="Comment"
            placeholder="Add a comment to your review"
            maxLength={REVIEW_TEXT_MAX_LENGTH}
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className="min-h-30"
          />
        </Container>

        <Container className="mx-3.5 flex gap-4 border-t border-line py-4">
          <Button
            type="button"
            variant="muted"
            fullWidth
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            fullWidth
            loading={isPending}
            leftIcon={<AddIcon size={16} />}
          >
            Add review
          </Button>
        </Container>
      </Container>
    </ModalOverlay>
  );
};
