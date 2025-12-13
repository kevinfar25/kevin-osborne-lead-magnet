export type BlogCategory = 'software-reviews' | 'financial-reviews' | 'business-ideas';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  readTime?: string;
  image?: string;
  content: string;
  tags?: string[];
}
