'use client';

import Link from 'next/link';
import { businessIdeas } from '@/config/business-ideas';
import type { BusinessIdea, DifficultyLevel, CostLevel } from '@/types/reviews';
import { Section, SectionHeader } from '@/components/layout/Section';

/**
 * Color mapping for difficulty levels
 * easy = green, medium = yellow, hard = red
 */
const difficultyColors: Record<DifficultyLevel, string> = {
  easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

/**
 * Color mapping for startup cost levels
 * low = green (good), medium = yellow, high = red (expensive)
 */
const startupCostColors: Record<CostLevel, string> = {
  low: 'text-green-400',
  medium: 'text-yellow-400',
  high: 'text-red-400',
};

/**
 * Color mapping for profit potential levels
 * low = red (bad), medium = yellow, high = green (good)
 */
const profitPotentialColors: Record<CostLevel, string> = {
  low: 'text-red-400',
  medium: 'text-yellow-400',
  high: 'text-green-400',
};

/**
 * Format level text for display (capitalize first letter)
 */
function formatLevel(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

/**
 * Individual business idea card component
 */
function BusinessIdeaCard({ idea }: { idea: BusinessIdea }) {
  return (
    <Link
      href={`/blog/business-ideas/${idea.slug}`}
      className="block glass-card rounded-xl p-6 transition-all duration-300 hover:border-[var(--border-hover)] hover:transform hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,212,170,0.15)] group"
    >
      {/* Title */}
      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">
        {idea.title}
      </h3>

      {/* Description */}
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
        {idea.description}
      </p>

      {/* Difficulty Badge */}
      <div className="mb-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[idea.difficulty]}`}
        >
          {formatLevel(idea.difficulty)} Difficulty
        </span>
      </div>

      {/* Indicators */}
      <div className="flex flex-col gap-2 pt-4 border-t border-[var(--border)]">
        {/* Startup Cost */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-muted)]">Startup Cost</span>
          <span className={`font-medium ${startupCostColors[idea.startupCost]}`}>
            {formatLevel(idea.startupCost)}
          </span>
        </div>

        {/* Profit Potential */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-muted)]">Profit Potential</span>
          <span className={`font-medium ${profitPotentialColors[idea.profitPotential]}`}>
            {formatLevel(idea.profitPotential)}
          </span>
        </div>
      </div>

      {/* Read More CTA */}
      <div className="mt-4 pt-4 border-t border-[var(--border)]">
        <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] group-hover:underline">
          Read More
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

/**
 * BusinessIdeas section component
 * Displays a grid of business idea cards with difficulty, startup cost, and profit potential indicators
 */
export function BusinessIdeas() {
  return (
    <Section id="business-ideas">
      <SectionHeader
        badge="OPPORTUNITIES"
        title="Business Ideas to Explore"
        description="Discover profitable business opportunities matched to your skills and budget"
      />

      {/* Responsive grid: 1 column mobile, 2 tablet, 3 desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {businessIdeas.map((idea) => (
          <BusinessIdeaCard key={idea.id} idea={idea} />
        ))}
      </div>
    </Section>
  );
}
