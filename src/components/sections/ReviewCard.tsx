import React from 'react';
import Link from 'next/link';
import type { SoftwareReview, FinancialReview } from '@/types/reviews';
import { Badge } from '@/components/ui/Badge';
import { Rating } from '@/components/ui/Rating';

export type ReviewCardVariant = 'software' | 'financial';

export interface ReviewCardProps {
  /** The review data (SoftwareReview or FinancialReview) */
  review: SoftwareReview | FinancialReview;
  /** The variant determines styling and displayed fields */
  variant: ReviewCardVariant;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Formats a category slug into a human-readable label.
 * E.g., 'credit-cards' becomes 'Credit Cards'
 */
function formatCategory(category: string): string {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * ReviewCard component for displaying software or financial product reviews.
 * Uses glass-card styling with hover effects per the dark obsidian theme.
 */
export function ReviewCard({ review, variant, className = '' }: ReviewCardProps) {
  // Determine the detail page URL based on variant
  const detailHref = variant === 'software'
    ? `/reviews/software/${review.slug}`
    : `/reviews/financial/${review.slug}`;

  return (
    <Link
      href={detailHref}
      className={`
        block glass-card rounded-xl p-6
        transition-all duration-300
        hover:bg-[var(--bg-card-hover)]
        hover:border-[var(--border-hover)]
        hover:transform hover:-translate-y-1
        hover:shadow-[0_8px_40px_rgba(0,212,170,0.15)]
        group
        ${className}
      `}
    >
      {/* Header: Logo placeholder, Name, and Badge */}
      <div className="flex items-start gap-4 mb-4">
        {/* Logo Placeholder */}
        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center overflow-hidden">
          {review.logo ? (
            <span className="text-[var(--text-muted)] text-xs font-medium">
              {/* Placeholder for actual logo - showing initials */}
              {review.name.substring(0, 2).toUpperCase()}
            </span>
          ) : (
            <span className="text-[var(--text-muted)] text-xs font-medium">
              {review.name.substring(0, 2).toUpperCase()}
            </span>
          )}
        </div>

        {/* Name and Badge */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
              {review.name}
            </h3>
            {review.badge && (
              <Badge variant={review.badge} size="sm" />
            )}
          </div>

          {/* Rating */}
          <div className="mt-1 flex items-center gap-2">
            <Rating value={review.rating} size="sm" showValue />
            <span className="text-xs text-[var(--text-muted)]">
              ({review.reviewCount.toLocaleString()} reviews)
            </span>
          </div>
        </div>
      </div>

      {/* Description snippet */}
      <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-4">
        {review.description}
      </p>

      {/* Category Tag */}
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[var(--accent-muted)] text-xs font-medium text-[var(--accent)]">
          {formatCategory(review.category)}
        </span>

        {/* CTA Button */}
        <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] group-hover:underline">
          {variant === 'software' ? 'View Review' : 'Learn More'}
          <svg
            className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
