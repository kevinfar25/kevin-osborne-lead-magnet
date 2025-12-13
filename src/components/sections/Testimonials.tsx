'use client';

import { Section, SectionHeader } from '@/components/layout/Section';
import { Rating } from '@/components/ui/Rating';

/**
 * Testimonial data interface
 */
interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  company: string;
  rating: number;
}

/**
 * Mock testimonials data
 */
const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    quote:
      'Luminwise helped us find the perfect CRM in just 10 minutes. Saved us weeks of research.',
    authorName: 'Sarah Chen',
    role: 'Marketing Director',
    company: 'TechFlow',
    rating: 5,
  },
  {
    id: 'testimonial-2',
    quote:
      'The comparison tools are incredibly detailed. We switched to their recommended accounting software and cut costs by 30%.',
    authorName: 'Michael Torres',
    role: 'CEO',
    company: 'GrowthLabs',
    rating: 5,
  },
  {
    id: 'testimonial-3',
    quote:
      'Finally, honest software reviews without the affiliate bias. Highly recommend for any business decision.',
    authorName: 'Emily Watson',
    role: 'Founder',
    company: 'CreativeStudio',
    rating: 5,
  },
];

/**
 * Individual testimonial card component
 */
function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="glass-card rounded-xl p-6 flex flex-col h-full">
      {/* Star Rating */}
      <div className="mb-4">
        <Rating value={testimonial.rating} showValue={false} size="sm" />
      </div>

      {/* Quote */}
      <blockquote className="flex-grow mb-6">
        <p className="text-[var(--text-secondary)] text-base leading-relaxed italic">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Author Info */}
      <footer className="pt-4 border-t border-[var(--border)]">
        <p className="font-semibold text-[var(--text-primary)]">
          {testimonial.authorName}
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          {testimonial.role} at {testimonial.company}
        </p>
      </footer>
    </article>
  );
}

/**
 * Testimonials section component
 * Displays customer testimonials in a 3-column grid with glass-card styling
 */
export function Testimonials() {
  return (
    <Section id="testimonials" variant="dark">
      <SectionHeader
        badge="TESTIMONIALS"
        title="What Business Owners Say"
        description="Join thousands of businesses making smarter software decisions"
      />

      {/* 3-column grid on desktop, responsive for smaller screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </Section>
  );
}
