"use client";

import { useEffect, useMemo, useState } from "react";
import {
  OutlineMessageIcon,
  MessagesTwo,
  StarIcon,
} from "@repo/icons";
import { Button, Container, Pagination, Text } from "@repo/ui";
import {
  MetricBand,
  RatingBreakdown,
} from "@/features/home-owner/reviews/components/review-summary";
import {
  useGetListingReviews,
  useGetListingReviewSummary,
} from "../../hooks/guest.hooks";
import { toReviewItem, toReviewSummary } from "../../guest.mappers";
import { PropertyReviewRow } from "./property-review-row";

export const PropertyReviewsTab = ({
  listingId,
  onAddReview,
  focusReviewId,
}: {
  listingId: string;
  onAddReview?: () => void;
  /** Expand and scroll to this review (e.g. right after it was added). */
  focusReviewId?: string | null;
}) => {
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState<string | null>(
    focusReviewId ?? null,
  );
  const { data: summary } = useGetListingReviewSummary(listingId);
  const { data: reviewPage, isLoading } = useGetListingReviews(listingId, page);

  const summaryView = useMemo(
    () => (summary ? toReviewSummary(summary) : null),
    [summary],
  );
  const reviews = useMemo(
    () => (reviewPage?.reviews ?? []).map(toReviewItem),
    [reviewPage],
  );

  // Newest reviews come first, so a just-added review is on page 1.
  useEffect(() => {
    if (!focusReviewId || !reviews.some((r) => r.id === focusReviewId)) return;
    document
      .getElementById(`review-${focusReviewId}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focusReviewId, reviews]);

  return (
    <Container className="flex flex-col gap-4">
      <Container className="grid grid-cols-2 gap-3 md:gap-4">
        <MetricBand
          label="Avg Rating"
          value={(summary?.averageRating ?? 0).toFixed(1)}
          suffix="/5.0"
          className="bg-indigo-back"
          valueClassName="text-indigo-fore"
          icon={<StarIcon size={72} className="text-indigo-fore" />}
          singleBandFullWidth
        />
        <MetricBand
          label="Total Reviews"
          value={String(summary?.totalReviews ?? 0)}
          className="bg-purple-fore"
          valueClassName="text-purple-back"
          icon={<MessagesTwo size={72} className="text-purple-back" />}
          singleBandFullWidth
        />
      </Container>

      {summaryView ? (
        <RatingBreakdown
          property={summaryView}
          gridClassName="md:grid md:grid-cols-4"
          showDescription={false}
        />
      ) : null}

      <Container className="rounded-xl bg-surface p-4">
        <Container className="flex items-center justify-between">
          <Text variant="body-sm" tone="primary">
            All Reviews
          </Text>
          <Button
            shorter
            rightIcon={<OutlineMessageIcon />}
            onClick={onAddReview}
          >
            Add a Review
          </Button>
        </Container>
        <Container className="mt-4 border-t border-line">
          {isLoading ? (
            <Text variant="body-sm" tone="secondary" className="py-8 text-center">
              Loading reviews...
            </Text>
          ) : reviews.length === 0 ? (
            <Text variant="body-sm" tone="secondary" className="py-8 text-center">
              No reviews yet. Be the first to review this property.
            </Text>
          ) : (
            reviews.map((review) => (
              <Container key={review.id} id={`review-${review.id}`}>
                <PropertyReviewRow
                  review={review}
                  expanded={expandedId === review.id}
                  onView={() => setExpandedId(review.id)}
                />
              </Container>
            ))
          )}
        </Container>
        {(reviewPage?.totalPages ?? 0) > 1 ? (
          <Pagination
            currentPage={page}
            totalPages={reviewPage?.totalPages ?? 1}
            onPageChange={(next) => {
              setPage(next);
              setExpandedId(null);
            }}
            align="start"
          />
        ) : null}
      </Container>
    </Container>
  );
};
