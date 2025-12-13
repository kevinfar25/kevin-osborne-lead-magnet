'use client';

import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  variant?: 'default' | 'dark' | 'accent';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-24 md:py-32',
};

const variantClasses = {
  default: '',
  dark: 'bg-[var(--bg-secondary)]',
  accent: 'section-accent',
};

export function Section({
  children,
  id,
  className = '',
  variant = 'default',
  padding = 'md',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${paddingClasses[padding]} ${variantClasses[variant]} ${className}`}
    >
      <div className="container mx-auto px-4 md:px-6">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeader({
  badge,
  title,
  description,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-muted)] border border-[var(--accent)]/30 mb-4 ${centered ? 'mx-auto' : ''}`}>
          <span className="text-sm font-medium text-[var(--accent)] font-mono">
            {badge}
          </span>
        </div>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
        {title}
      </h2>
      {description && (
        <p className={`text-lg text-[var(--text-secondary)] ${centered ? 'max-w-2xl mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
}
