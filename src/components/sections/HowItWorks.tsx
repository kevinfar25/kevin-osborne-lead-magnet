'use client';

import { Section, SectionHeader } from '../layout/Section';

/**
 * Quiz icon SVG component
 */
function QuizIcon() {
  return (
    <svg
      className="w-8 h-8 text-[var(--accent)]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
      />
    </svg>
  );
}

/**
 * Analyze/Match icon SVG component
 */
function AnalyzeIcon() {
  return (
    <svg
      className="w-8 h-8 text-[var(--accent)]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"
      />
    </svg>
  );
}

/**
 * List/Compare icon SVG component
 */
function ListIcon() {
  return (
    <svg
      className="w-8 h-8 text-[var(--accent)]"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
      />
    </svg>
  );
}

/**
 * Step card component for the how it works section
 */
interface StepCardProps {
  stepNumber: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function StepCard({ stepNumber, icon, title, description }: StepCardProps) {
  return (
    <div className="glass-card rounded-2xl p-6 md:p-8 text-center relative group transition-all duration-300 hover:border-[var(--border-hover)]">
      {/* Step number badge */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[var(--accent)] text-[var(--bg-primary)] text-xs font-bold flex items-center justify-center">
        {stepNumber}
      </div>

      {/* Icon container */}
      <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[var(--accent-muted)] flex items-center justify-center">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-lg md:text-xl font-semibold text-[var(--text-primary)] mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed">
        {description}
      </p>
    </div>
  );
}

/**
 * HowItWorks section component
 * Displays a 3-step explanation of the process
 */
export function HowItWorks() {
  const steps = [
    {
      icon: <QuizIcon />,
      title: 'Take the Quiz',
      description: 'Answer a few questions about your business needs',
    },
    {
      icon: <AnalyzeIcon />,
      title: 'Get Matched',
      description: 'Our algorithm finds the best software for you',
    },
    {
      icon: <ListIcon />,
      title: 'Compare & Choose',
      description: 'Review detailed comparisons and make an informed decision',
    },
  ];

  return (
    <Section id="how-it-works">
      <SectionHeader
        title="How It Works"
        description="Get personalized recommendations in minutes"
      />

      {/* Steps grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {steps.map((step, index) => (
          <StepCard
            key={step.title}
            stepNumber={index + 1}
            icon={step.icon}
            title={step.title}
            description={step.description}
          />
        ))}
      </div>

      {/* Connector lines (visible on desktop) */}
      <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-px bg-[var(--border)] -z-10" />
    </Section>
  );
}
