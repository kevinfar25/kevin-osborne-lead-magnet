'use client';

import { QuizFlow } from '@/components/quiz/QuizFlow';
import { Section } from '@/components/layout/Section';

/**
 * Hero section component for the Luminwise landing page.
 * Features a full viewport height layout with compelling copy on the left
 * and the interactive quiz component on the right.
 */
export function Hero() {
  return (
    <Section padding="none" className="min-h-screen flex items-center bg-mesh">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-muted)] via-transparent to-transparent opacity-50 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 md:py-24 relative z-10">
        {/* Left side: Headline, subheadline, and trust indicators */}
        <div className="space-y-8">
          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] leading-tight animate-fade-up">
            Find the Perfect{' '}
            <span className="text-[var(--accent)]">Software</span>{' '}
            for Your Business
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-lg animate-fade-up stagger-1">
            Answer a few quick questions and get personalized software recommendations backed by expert analysis.
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap gap-6 md:gap-8 pt-4 animate-fade-up stagger-2">
            <TrustIndicator value="10,000+" label="businesses helped" />
            <TrustIndicator value="500+" label="software reviews" />
            <TrustIndicator value="Free" label="no signup required" />
          </div>
        </div>

        {/* Right side: Quiz component */}
        <div className="w-full animate-fade-up stagger-3">
          <div className="glass-card rounded-2xl p-1">
            <QuizFlow />
          </div>
        </div>
      </div>
    </Section>
  );
}

/**
 * Trust indicator component displaying a metric value and label.
 */
interface TrustIndicatorProps {
  value: string;
  label: string;
}

function TrustIndicator({ value, label }: TrustIndicatorProps) {
  return (
    <div className="flex flex-col">
      <span className="text-2xl md:text-3xl font-bold text-[var(--accent)] font-mono">
        {value}
      </span>
      <span className="text-sm text-[var(--text-muted)]">
        {label}
      </span>
    </div>
  );
}
