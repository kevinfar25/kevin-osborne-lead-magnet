'use client';

/**
 * SecondaryCTA Section
 *
 * A compelling call-to-action section placed before the footer.
 * Features a gradient accent background with decorative orbs,
 * centered content, and a prominent CTA button.
 */

interface SecondaryCTAProps {
  /** Optional custom headline text */
  headline?: string;
  /** Optional custom subheadline text */
  subheadline?: string;
  /** Optional custom button text */
  buttonText?: string;
  /** Optional custom secondary text */
  secondaryText?: string;
}

export function SecondaryCTA({
  headline = "Ready to Find Your Perfect Software?",
  subheadline = "Join 10,000+ businesses who've found their ideal tools through our personalized recommendations.",
  buttonText = "Start Free Quiz",
  secondaryText = "No signup required \u2022 Takes 2 minutes",
}: SecondaryCTAProps) {
  /**
   * Handles the CTA button click - scrolls to the quiz section at the top of the page
   */
  const handleStartQuiz = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg,
            rgba(0, 212, 170, 0.15) 0%,
            rgba(0, 184, 148, 0.08) 50%,
            rgba(0, 212, 170, 0.12) 100%)`,
        }}
      />

      {/* Decorative gradient orbs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{
          background: 'radial-gradient(circle, #00b894 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-1/2 right-10 w-64 h-64 rounded-full blur-3xl opacity-15"
        style={{
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6 max-w-3xl mx-auto leading-tight">
          {headline}
        </h2>

        <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
          {subheadline}
        </p>

        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleStartQuiz}
            className="btn-accent px-8 py-4 text-lg font-bold rounded-xl"
          >
            {buttonText}
          </button>

          <p className="text-sm text-[var(--text-muted)]">
            {secondaryText}
          </p>
        </div>
      </div>

      {/* Bottom border gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
          opacity: 0.3,
        }}
      />
    </section>
  );
}
