import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Section, SectionHeader } from '@/components/layout/Section';
import { PostCard } from '@/components/blog';
import { getPostsByCategory, getCategoryInfo, type BlogCategory } from '@/lib/blog';
import { businessIdeas } from '@/config/business-ideas';
import type { BusinessIdea, DifficultyLevel, CostLevel } from '@/types/reviews';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

// Valid categories for static generation
const validCategories: BlogCategory[] = ['software-reviews', 'financial-reviews', 'business-ideas'];

export function generateStaticParams() {
  return validCategories.map((category) => ({
    category,
  }));
}

/**
 * Color mapping for difficulty levels
 */
const difficultyColors: Record<DifficultyLevel, string> = {
  easy: 'bg-green-500/20 text-green-400 border-green-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const startupCostColors: Record<CostLevel, string> = {
  low: 'text-green-400',
  medium: 'text-yellow-400',
  high: 'text-red-400',
};

const profitPotentialColors: Record<CostLevel, string> = {
  low: 'text-red-400',
  medium: 'text-yellow-400',
  high: 'text-green-400',
};

function formatLevel(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

function BusinessIdeaCard({ idea }: { idea: BusinessIdea }) {
  return (
    <Link
      href={`/blog/business-ideas/${idea.slug}`}
      className="block glass-card rounded-xl p-6 transition-all duration-300 hover:border-[var(--border-hover)] hover:transform hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,212,170,0.15)] group"
    >
      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-[var(--accent)] transition-colors">
        {idea.title}
      </h3>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
        {idea.description}
      </p>
      <div className="mb-4">
        <span
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${difficultyColors[idea.difficulty]}`}
        >
          {formatLevel(idea.difficulty)} Difficulty
        </span>
      </div>
      <div className="flex flex-col gap-2 pt-4 border-t border-[var(--border)]">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-muted)]">Startup Cost</span>
          <span className={`font-medium ${startupCostColors[idea.startupCost]}`}>
            {formatLevel(idea.startupCost)}
          </span>
        </div>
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

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryInfo = getCategoryInfo(category);

  if (!categoryInfo) {
    return {
      title: 'Category Not Found | Luminwise Blog',
    };
  }

  return {
    title: `${categoryInfo.title} | Luminwise Blog`,
    description: categoryInfo.description,
  };
}

/**
 * Category listing page
 * Shows all posts in a specific category
 */
export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;

  // Validate category
  if (!validCategories.includes(category as BlogCategory)) {
    notFound();
  }

  const categoryInfo = getCategoryInfo(category);
  const posts = await getPostsByCategory(category as BlogCategory);

  return (
    <div className="bg-mesh">
      {/* Hero Section */}
      <Section padding="lg">
        <div className="text-center max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
              <li>
                <Link href="/blog" className="hover:text-[var(--accent)] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="text-[var(--text-secondary)]">
                {categoryInfo?.title}
              </li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4">
            {categoryInfo?.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)]">
            {categoryInfo?.description}
          </p>
        </div>
      </Section>

      {/* Content Grid Section */}
      <Section padding="lg" variant="dark">
        {category === 'business-ideas' ? (
          <>
            <SectionHeader
              title="Business Ideas"
              description="Discover profitable business opportunities matched to your skills and budget"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessIdeas.map((idea) => (
                <BusinessIdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          </>
        ) : posts.length > 0 ? (
          <>
            <SectionHeader
              title="Latest Articles"
              description={`Browse our latest ${categoryInfo?.title.toLowerCase()} articles`}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--bg-card)] mb-6">
              <svg
                className="w-10 h-10 text-[var(--text-muted)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              No articles yet
            </h3>
            <p className="text-[var(--text-secondary)] mb-6">
              We&apos;re working on adding content to this category. Check back soon!
            </p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 btn-accent px-6 py-3 rounded-lg text-sm font-semibold"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Blog
            </Link>
          </div>
        )}
      </Section>
    </div>
  );
}
