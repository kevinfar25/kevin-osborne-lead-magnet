import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Section } from '@/components/layout/Section';
import { PostCard } from '@/components/blog';
import {
  getPostBySlug,
  getRelatedPosts,
  getAllPosts,
  getCategoryInfo,
  formatDate,
  formatCategorySlug,
  type BlogCategory,
} from '@/lib/blog';

interface PostPageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

// Valid categories
const validCategories: BlogCategory[] = ['software-reviews', 'financial-reviews', 'business-ideas'];

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    category: post.category,
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps) {
  const { category, slug } = await params;
  const post = await getPostBySlug(category as BlogCategory, slug);

  if (!post) {
    return {
      title: 'Post Not Found | Luminwise Blog',
    };
  }

  return {
    title: `${post.title} | Luminwise Blog`,
    description: post.excerpt,
  };
}

/**
 * Individual blog post page
 * Displays full post content with related posts
 */
export default async function PostPage({ params }: PostPageProps) {
  const { category, slug } = await params;

  // Validate category
  if (!validCategories.includes(category as BlogCategory)) {
    notFound();
  }

  const post = await getPostBySlug(category as BlogCategory, slug);

  if (!post) {
    notFound();
  }

  const categoryInfo = getCategoryInfo(category);
  const relatedPosts = await getRelatedPosts(category as BlogCategory, slug, 3);

  return (
    <div className="bg-mesh">
      {/* Article Header */}
      <Section padding="lg">
        <article className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
              <li>
                <Link href="/blog" className="hover:text-[var(--accent)] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li>
                <Link
                  href={`/blog/${category}`}
                  className="hover:text-[var(--accent)] transition-colors"
                >
                  {categoryInfo?.title}
                </Link>
              </li>
              <li>
                <span className="mx-2">/</span>
              </li>
              <li className="text-[var(--text-secondary)] truncate max-w-[200px]">
                {post.title}
              </li>
            </ol>
          </nav>

          {/* Category Badge */}
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent)] text-[var(--bg-primary)]">
              {formatCategorySlug(category)}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-6">
            {post.title}
          </h1>

          {/* Meta info */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)] mb-8">
            <span className="flex items-center gap-2">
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
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              {post.author}
            </span>
            <span className="flex items-center gap-2">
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
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              {formatDate(post.publishedAt)}
            </span>
            {post.readTime && (
              <span className="flex items-center gap-2">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {post.readTime}
              </span>
            )}
          </div>

          {/* Featured Image */}
          {post.image && (
            <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-10">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div
            className="prose prose-invert prose-lg max-w-none
              prose-headings:text-[var(--text-primary)] prose-headings:font-bold
              prose-p:text-[var(--text-secondary)]
              prose-a:text-[var(--accent)] prose-a:no-underline hover:prose-a:underline
              prose-strong:text-[var(--text-primary)]
              prose-code:text-[var(--accent)] prose-code:bg-[var(--bg-card)] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-[var(--bg-card)] prose-pre:border prose-pre:border-[var(--border)]
              prose-blockquote:border-l-[var(--accent)] prose-blockquote:text-[var(--text-secondary)]
              prose-li:text-[var(--text-secondary)]
              prose-hr:border-[var(--border)]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 pt-8 border-t border-[var(--border)]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-[var(--text-muted)]">Tags:</span>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium text-[var(--text-secondary)] bg-[var(--bg-card)] rounded-full border border-[var(--border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back to category link */}
          <div className="mt-10 pt-8 border-t border-[var(--border)]">
            <Link
              href={`/blog/${category}`}
              className="inline-flex items-center gap-2 text-[var(--accent)] hover:underline"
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
              Back to {categoryInfo?.title}
            </Link>
          </div>
        </article>
      </Section>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <Section padding="lg" variant="dark">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-8">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => (
                <PostCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </div>
        </Section>
      )}
    </div>
  );
}
