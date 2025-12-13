import React from 'react';
import Link from 'next/link';
import type { SoftwareReview, FinancialReview } from '@/types/reviews';
import { Section, SectionHeader } from '@/components/layout/Section';
import { ReviewCard, ReviewCardVariant } from './ReviewCard';

export interface ReviewsSectionProps {
  /** Section title */
  title: string;
  /** Section subtitle/description */
  subtitle?: string;
  /** Array of reviews to display */
  reviews: (SoftwareReview | FinancialReview)[];
  /** Variant determines card styling ('software' or 'financial') */
  variant: ReviewCardVariant;
  /** Whether to show the "View All Reviews" link at the bottom */
  showViewAll?: boolean;
  /** Custom href for the "View All" link */
  viewAllHref?: string;
  /** Optional section ID for anchor links */
  id?: string;
  /** Additional CSS classes */
  className?: string;
}

/**
 * ReviewsSection displays a grid of featured reviews.
 * Uses the Section component with SectionHeader for consistent layout.
 * Grid: 3 columns on desktop, 2 on tablet, 1 on mobile.
 */
export function ReviewsSection({
  title,
  subtitle,
  reviews,
  variant,
  showViewAll = false,
  viewAllHref = '#',
  id,
  className = '',
}: ReviewsSectionProps) {
  // Don't render if no reviews
  if (!reviews || reviews.length === 0) {
    return null;
  }

  return (
    <Section id={id} className={className} variant="default" padding="md">
      {/* Section Header */}
      <SectionHeader
        title={title}
        description={subtitle}
        centered
      />

      {/* Reviews Grid: 1 col mobile, 2 col tablet, 3 col desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            variant={variant}
          />
        ))}
      </div>

      {/* View All Link */}
      {showViewAll && (
        <div className="mt-10 text-center">
          <Link
            href={viewAllHref}
            className="
              inline-flex items-center gap-2
              px-6 py-3
              text-base font-medium
              text-[var(--text-primary)]
              bg-transparent
              border border-[var(--border)]
              rounded-lg
              transition-all duration-200
              hover:border-[var(--accent)]
              hover:text-[var(--accent)]
              hover:bg-[var(--accent-muted)]
            "
          >
            View All Reviews
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      )}
    </Section>
  );
}
