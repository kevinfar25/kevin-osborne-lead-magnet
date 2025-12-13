/**
 * Blog posts data - aggregated from all categories
 */

import type { BlogPost } from '@/types/blog';
import { softwareReviewPosts } from './software-reviews';
import { financialReviewsPosts } from './financial-reviews';
import { businessIdeasPosts } from './business-ideas';

export const posts: BlogPost[] = [
  ...softwareReviewPosts,
  ...financialReviewsPosts,
  ...businessIdeasPosts,
];

export { softwareReviewPosts } from './software-reviews';
export { financialReviewsPosts } from './financial-reviews';
export { businessIdeasPosts } from './business-ideas';
