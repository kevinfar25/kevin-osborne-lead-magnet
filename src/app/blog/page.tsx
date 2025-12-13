import Link from 'next/link';
import { Section, SectionHeader } from '@/components/layout/Section';
import { categories } from '@/lib/blog';

/**
 * Blog index page
 * Displays blog title, subtitle, and category sections
 */
export default function BlogPage() {
  // Icons for each category
  const categoryIcons: Record<string, JSX.Element> = {
    code: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    chart: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    lightbulb: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  };

  return (
    <div className="bg-mesh">
      {/* Hero Section */}
      <Section padding="lg">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-muted)] border border-[var(--accent)]/30 mb-6">
            <span className="text-sm font-medium text-[var(--accent)] font-mono">
              Blog
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--text-primary)] mb-6">
            Luminwise Blog
          </h1>
          <p className="text-xl text-[var(--text-secondary)]">
            Expert insights on software, finance, and business
          </p>
        </div>
      </Section>

      {/* Categories Section */}
      <Section padding="lg" variant="dark">
        <SectionHeader
          badge="Categories"
          title="Explore Our Content"
          description="Dive into our expert articles across three main topics"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/blog/${category.slug}`}
              className="group glass-card rounded-xl p-8 text-center transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[var(--shadow-glow)]"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--accent-muted)] text-[var(--accent)] mb-6 group-hover:scale-110 transition-transform">
                {categoryIcons[category.icon]}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">
                {category.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                {category.description}
              </p>

              {/* CTA */}
              <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                View Articles
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}
