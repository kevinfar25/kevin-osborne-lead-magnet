'use client';

import { Section } from '../layout/Section';

/**
 * Logo wrapper component with hover effect
 * Provides consistent sizing and hover brightness transition
 */
function LogoWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center px-4 py-3 min-w-[100px] transition-opacity duration-200 opacity-80 hover:opacity-100">
      {children}
    </div>
  );
}

/**
 * TechCrunch logo - Distinctive bold wordmark style
 */
function TechCrunchLogo() {
  return (
    <svg
      width="120"
      height="24"
      viewBox="0 0 120 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TechCrunch"
    >
      <text
        x="0"
        y="18"
        fill="var(--text-secondary)"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        TechCrunch
      </text>
    </svg>
  );
}

/**
 * Forbes logo - Classic serif wordmark
 */
function ForbesLogo() {
  return (
    <svg
      width="80"
      height="24"
      viewBox="0 0 80 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Forbes"
    >
      <text
        x="0"
        y="18"
        fill="var(--text-secondary)"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="20"
        fontWeight="400"
        fontStyle="italic"
        letterSpacing="1"
      >
        Forbes
      </text>
    </svg>
  );
}

/**
 * Entrepreneur logo - Clean modern wordmark
 */
function EntrepreneurLogo() {
  return (
    <svg
      width="120"
      height="24"
      viewBox="0 0 120 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Entrepreneur"
    >
      <text
        x="0"
        y="17"
        fill="var(--text-secondary)"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="14"
        fontWeight="600"
        letterSpacing="0.5"
      >
        Entrepreneur
      </text>
    </svg>
  );
}

/**
 * Inc. logo - Bold serif wordmark
 */
function IncLogo() {
  return (
    <svg
      width="50"
      height="28"
      viewBox="0 0 50 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Inc."
    >
      <text
        x="0"
        y="22"
        fill="var(--text-secondary)"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="24"
        fontWeight="700"
        letterSpacing="-1"
      >
        INC.
      </text>
    </svg>
  );
}

/**
 * Business Insider logo - BI monogram style
 */
function BusinessInsiderLogo() {
  return (
    <svg
      width="110"
      height="24"
      viewBox="0 0 110 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Business Insider"
    >
      {/* BI monogram */}
      <rect
        x="0"
        y="2"
        width="20"
        height="20"
        fill="var(--text-secondary)"
        rx="2"
      />
      <text
        x="4"
        y="17"
        fill="var(--bg-secondary)"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="12"
        fontWeight="700"
      >
        BI
      </text>
      {/* Business Insider text */}
      <text
        x="26"
        y="10"
        fill="var(--text-secondary)"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.5"
      >
        Business
      </text>
      <text
        x="26"
        y="20"
        fill="var(--text-secondary)"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="8"
        fontWeight="600"
        letterSpacing="0.5"
      >
        Insider
      </text>
    </svg>
  );
}

/**
 * SocialProof section component
 * Displays a logo bar showing trusted brands/publications
 * Uses dark variant and horizontal scroll on mobile
 */
export function SocialProof() {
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
          <LogoWrapper>
            <TechCrunchLogo />
          </LogoWrapper>
          <LogoWrapper>
            <ForbesLogo />
          </LogoWrapper>
          <LogoWrapper>
            <EntrepreneurLogo />
          </LogoWrapper>
          <LogoWrapper>
            <IncLogo />
          </LogoWrapper>
          <LogoWrapper>
            <BusinessInsiderLogo />
          </LogoWrapper>
        </div>
      </div>

      {/* Divider line */}
      <div className="mt-8 border-t border-[var(--border)]" />
    </Section>
  );
}
