'use client';

import { Section } from '../layout/Section';

/**
 * Company logo placeholder component
 * Displays a muted company name as a placeholder for actual logos
 */
function LogoPlaceholder({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center px-6 py-3 min-w-[140px]">
      <span className="text-[var(--text-muted)] text-sm font-semibold tracking-wide uppercase whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

/**
 * SocialProof section component
 * Displays a logo bar showing trusted brands/publications
 * Uses dark variant and horizontal scroll on mobile
 */
export function SocialProof() {
  const companies = [
    'TechCrunch',
    'Forbes',
    'Entrepreneur',
    'Inc.',
    'Business Insider',
  ];

  return (
    <Section variant="dark" padding="sm">
      <div className="text-center mb-8">
        <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">
          Trusted by leading businesses
        </p>
      </div>

      {/* Logo container with horizontal scroll on mobile */}
      <div className="relative">
        {/* Fade edges for scroll indication on mobile */}
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none md:hidden" />
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent z-10 pointer-events-none md:hidden" />

        {/* Scrollable logo row */}
        <div className="flex items-center justify-start md:justify-center gap-4 md:gap-8 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          {companies.map((company) => (
            <LogoPlaceholder key={company} name={company} />
          ))}
        </div>
      </div>

      {/* Divider line */}
      <div className="mt-8 border-t border-[var(--border)]" />
    </Section>
  );
}
