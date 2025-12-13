/**
 * Blog utilities and type definitions
 * Handles blog post data retrieval and manipulation
 */

export type BlogCategory = 'software-reviews' | 'financial-reviews' | 'business-ideas';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  image?: string;
  tags?: string[];
  readTime?: string;
}

export interface CategoryInfo {
  slug: BlogCategory;
  title: string;
  description: string;
  icon: string;
}

// Category metadata
export const categories: CategoryInfo[] = [
  {
    slug: 'software-reviews',
    title: 'Software Reviews',
    description: 'In-depth reviews of the best business software, from CRM to project management tools.',
    icon: 'code',
  },
  {
    slug: 'financial-reviews',
    title: 'Financial Reviews',
    description: 'Expert analysis of financial products, credit cards, loans, and payment solutions.',
    icon: 'chart',
  },
  {
    slug: 'business-ideas',
    title: 'Business Ideas',
    description: 'Actionable business ideas, startup guides, and entrepreneurship insights.',
    icon: 'lightbulb',
  },
];

/**
 * Get category info by slug
 */
export function getCategoryInfo(slug: string): CategoryInfo | undefined {
  return categories.find((cat) => cat.slug === slug);
}

/**
 * Get category title formatted for display
 */
export function getCategoryTitle(slug: string): string {
  const category = getCategoryInfo(slug);
  return category?.title || formatCategorySlug(slug);
}

/**
 * Format a category slug for display (fallback)
 */
export function formatCategorySlug(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Get all posts by category
 */
export async function getPostsByCategory(category: BlogCategory): Promise<BlogPost[]> {
  const { posts } = await import('@/data/posts');
  return posts.filter((post) => post.category === category);
}

/**
 * Get a single post by category and slug
 */
export async function getPostBySlug(category: BlogCategory, slug: string): Promise<BlogPost | undefined> {
  const { posts } = await import('@/data/posts');
  return posts.find((post) => post.category === category && post.slug === slug);
}

/**
 * Get all posts
 */
export async function getAllPosts(): Promise<BlogPost[]> {
  const { posts } = await import('@/data/posts');
  return posts;
}

/**
 * Get related posts (same category, excluding current post)
 */
export async function getRelatedPosts(category: BlogCategory, currentSlug: string, limit: number = 3): Promise<BlogPost[]> {
  const categoryPosts = await getPostsByCategory(category);
  return categoryPosts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, limit);
}

/**
 * Calculate estimated read time based on content length
 */
export function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
