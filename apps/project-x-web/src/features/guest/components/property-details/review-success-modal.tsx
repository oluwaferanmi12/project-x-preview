"use client";

import { Check, DialogDecorationIcon } from "@repo/icons";
import { Button, Container, Text } from "@repo/ui";
import { ModalOverlay } from "./modal-overlay";

type ReviewSuccessModalProps = {
  onClose: () => void;
  onViewReview: () => void;
};

export const ReviewSuccessModal = ({
  onClose,
  onViewReview,
}: ReviewSuccessModalProps) => (
  <ModalOverlay
    onClose={onClose}
    label="Review successfully added"
    className="flex items-center justify-center bg-primary/60 p-4"
  >
    <Container
      className="absolute inset-0"
      aria-hidden="true"
      onClick={onClose}
    />
    <Container className="relative w-full max-w-80 overflow-hidden rounded-2xl bg-surface">
      <Container
        className="relative mx-1 mt-1 grid h-28 place-items-center overflow-hidden rounded-xl bg-sc50"
        aria-hidden="true"
      >
        <DialogDecorationIcon
          backgroundColor="var(--sc50)"
          color="var(--sc75)"
          className="absolute inset-0 h-full w-full"
        />
        <Container className="relative flex h-16 w-16 items-center justify-center rounded-full bg-sc300 text-inverted">
          <Check size={32} />
        </Container>
      </Container>

      <Container className="px-3.5 pb-4 pt-5">
        <Text as="h2" variant="body-lg" tone="primary">
          Review successfully added
        </Text>
        <Text variant="body-sm" tone="secondary" className="mt-2">
          Your review has been added to the property review score and available
          to the public.
        </Text>
        <Container className="mt-4 flex gap-4 border-t border-line pt-4">
          <Button variant="muted" fullWidth onClick={onClose}>
            OK
          </Button>
          <Button fullWidth onClick={onViewReview}>
            View review
          </Button>
        </Container>
      </Container>
    </Container>
  </ModalOverlay>
);
