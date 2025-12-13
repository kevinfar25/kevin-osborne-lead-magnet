import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { softwareReviews } from '@/config/reviews';
import { Badge } from '@/components/ui/Badge';
import { Rating } from '@/components/ui/Rating';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static params for all software review slugs.
 * This enables static generation for all review pages.
 */
export async function generateStaticParams() {
  return softwareReviews.map((review) => ({
    slug: review.slug,
  }));
}

/**
 * Generate metadata for SEO with product name and description.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const review = softwareReviews.find((r) => r.slug === slug);

  if (!review) {
    return {
      title: 'Review Not Found',
    };
  }

  return {
    title: `${review.name} Review | Software Reviews`,
    description: review.description,
  };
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
 * Software review detail page component.
 * Displays comprehensive review information including pros, cons, pricing, and CTA.
 */
export default async function SoftwareReviewPage({ params }: PageProps) {
  const { slug } = await params;
  const review = softwareReviews.find((r) => r.slug === slug);

  if (!review) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-mesh">
      {/* Hero Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 sm:p-12">
            {/* Back Link */}
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors mb-8"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Home
            </Link>

            {/* Header with Logo, Name, Badge */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-6 mb-8">
              {/* Logo Placeholder */}
              <div className="flex-shrink-0 w-20 h-20 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center">
                <span className="text-[var(--text-muted)] text-xl font-semibold">
                  {review.name.substring(0, 2).toUpperCase()}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap mb-3">
                  <h1 className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
                    {review.name}
                  </h1>
                  {review.badge && <Badge variant={review.badge} size="md" />}
                </div>

                {/* Rating and Review Count */}
                <div className="flex items-center gap-3 mb-4">
                  <Rating value={review.rating} size="lg" showValue />
                  <span className="text-[var(--text-secondary)]">
                    ({review.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>

                {/* Category Tag */}
                <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[var(--accent-muted)] text-sm font-medium text-[var(--accent)]">
                  {formatCategory(review.category)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">
              Overview
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {review.description}
            </p>
          </div>
        </div>
      </section>

      {/* Pros and Cons Section - Two Column Layout */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pros */}
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#22c55e]/20 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#22c55e]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                Pros
              </h2>
              <ul className="space-y-3">
                {review.pros.map((pro, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[var(--text-secondary)]"
                  >
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#22c55e] mt-2" />
                    {pro}
                  </li>
                ))}
              </ul>
            </div>

            {/* Cons */}
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#ef4444]/20 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#ef4444]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </span>
                Cons
              </h2>
              <ul className="space-y-3">
                {review.cons.map((con, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[var(--text-secondary)]"
                  >
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#ef4444] mt-2" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">
              Pricing
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-[var(--accent)]">
                {review.pricing}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">
              Ready to get started with {review.name}?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
              Join {review.reviewCount.toLocaleString()}+ users who have already reviewed {review.name}.
            </p>
            <a
              href={review.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 btn-accent px-8 py-4 rounded-xl text-lg"
            >
              Visit {review.name}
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
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
