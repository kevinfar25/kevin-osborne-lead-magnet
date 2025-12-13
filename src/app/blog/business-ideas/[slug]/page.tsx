import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { businessIdeas } from '@/config/business-ideas';
import type { DifficultyLevel, CostLevel } from '@/types/reviews';

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate static params for all business idea slugs.
 */
export async function generateStaticParams() {
  return businessIdeas.map((idea) => ({
    slug: idea.slug,
  }));
}

/**
 * Generate metadata for SEO.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const idea = businessIdeas.find((i) => i.slug === slug);

  if (!idea) {
    return {
      title: 'Business Idea Not Found',
    };
  }

  return {
    title: `${idea.title} - How to Start This Business | Luminwise`,
    description: idea.description,
  };
}

/**
 * Color mappings for badges
 */
const difficultyColors: Record<DifficultyLevel, string> = {
  easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const costColors: Record<CostLevel, { startup: string; profit: string }> = {
  low: { startup: 'text-green-400', profit: 'text-red-400' },
  medium: { startup: 'text-yellow-400', profit: 'text-yellow-400' },
  high: { startup: 'text-red-400', profit: 'text-green-400' },
};

function formatLevel(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function formatCategory(category: string): string {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Business idea detail page.
 */
export default async function BusinessIdeaPage({ params }: PageProps) {
  const { slug } = await params;
  const idea = businessIdeas.find((i) => i.slug === slug);

  if (!idea) {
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
              href="/blog/business-ideas"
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
              Back to Business Ideas
            </Link>

            {/* Title and badges */}
            <div className="mb-8">
              <div className="flex items-center gap-3 flex-wrap mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[var(--accent-muted)] text-sm font-medium text-[var(--accent)]">
                  {formatCategory(idea.category)}
                </span>
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[idea.difficulty]}`}
                >
                  {formatLevel(idea.difficulty)} Difficulty
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-4">
                {idea.title}
              </h1>
              <p className="text-lg text-[var(--text-secondary)]">
                {idea.description}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-[var(--bg-secondary)] rounded-xl p-4 text-center">
                <p className="text-xs text-[var(--text-muted)] mb-1">Startup Cost</p>
                <p className={`text-lg font-bold ${costColors[idea.startupCost].startup}`}>
                  {formatLevel(idea.startupCost)}
                </p>
              </div>
              <div className="bg-[var(--bg-secondary)] rounded-xl p-4 text-center">
                <p className="text-xs text-[var(--text-muted)] mb-1">Profit Potential</p>
                <p className={`text-lg font-bold ${costColors[idea.profitPotential].profit}`}>
                  {formatLevel(idea.profitPotential)}
                </p>
              </div>
              {idea.estimatedInvestment && (
                <div className="bg-[var(--bg-secondary)] rounded-xl p-4 text-center">
                  <p className="text-xs text-[var(--text-muted)] mb-1">Investment</p>
                  <p className="text-lg font-bold text-[var(--accent)]">
                    {idea.estimatedInvestment}
                  </p>
                </div>
              )}
              {idea.timeToProfit && (
                <div className="bg-[var(--bg-secondary)] rounded-xl p-4 text-center">
                  <p className="text-xs text-[var(--text-muted)] mb-1">Time to Profit</p>
                  <p className="text-lg font-bold text-[var(--text-primary)]">
                    {idea.timeToProfit}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      {idea.overview && (
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">
                Overview
              </h2>
              <div className="prose prose-invert max-w-none">
                {idea.overview.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-[var(--text-secondary)] leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Getting Started Section */}
      {idea.gettingStarted && idea.gettingStarted.length > 0 && (
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[var(--accent-muted)] flex items-center justify-center">
                  <svg className="w-5 h-5 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                Getting Started
              </h2>
              <ol className="space-y-4">
                {idea.gettingStarted.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--accent)] text-[var(--bg-primary)] flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <span className="text-[var(--text-secondary)] pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* Requirements and Challenges Grid */}
      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Requirements */}
            {idea.keyRequirements && idea.keyRequirements.length > 0 && (
              <div className="glass-card rounded-2xl p-8">
                <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </span>
                  Key Requirements
                </h2>
                <ul className="space-y-3">
                  {idea.keyRequirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3 text-[var(--text-secondary)]">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-blue-400 mt-2" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Potential Challenges */}
            {idea.potentialChallenges && idea.potentialChallenges.length > 0 && (
              <div className="glass-card rounded-2xl p-8">
                <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </span>
                  Potential Challenges
                </h2>
                <ul className="space-y-3">
                  {idea.potentialChallenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-3 text-[var(--text-secondary)]">
                      <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-orange-400 mt-2" />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Success Tips Section */}
      {idea.successTips && idea.successTips.length > 0 && (
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="glass-card rounded-2xl p-8 border-[var(--accent)] bg-[var(--accent-muted)]/30">
              <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[var(--accent)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </span>
                Tips for Success
              </h2>
              <ul className="space-y-4">
                {idea.successTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--accent)] text-[var(--bg-primary)] flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-[var(--text-secondary)]">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">
              Ready to Start Your {idea.title}?
            </h2>
            <p className="text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
              Take our free quiz to get personalized software recommendations that will help you launch and grow your business.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 btn-accent px-8 py-4 rounded-xl text-lg"
            >
              Get Your Free Tech Stack Report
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
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
