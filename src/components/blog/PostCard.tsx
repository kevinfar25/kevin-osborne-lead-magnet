'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { BlogPost } from '@/lib/blog';
import { formatDate, formatCategorySlug } from '@/lib/blog';

interface PostCardProps {
  post: BlogPost;
}

/**
 * Blog post card component with glass-card styling
 * Displays post image, title, excerpt, date, and category badge
 */
export function PostCard({ post }: PostCardProps) {
  const { slug, title, excerpt, category, publishedAt, image, readTime } = post;

  return (
    <Link
      href={`/blog/${category}/${slug}`}
      className="group block glass-card rounded-xl overflow-hidden transition-all duration-300 hover:border-[var(--border-hover)] hover:transform hover:-translate-y-1"
    >
      {/* Image placeholder / actual image */}
      <div className="relative aspect-[16/9] bg-[var(--bg-card)] overflow-hidden">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-secondary)]">
            <svg
              className="w-12 h-12 text-[var(--text-muted)]"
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
        )}
        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent)] text-[var(--bg-primary)]">
            {formatCategorySlug(category)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2">
          {excerpt}
        </p>

        {/* Meta info */}
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          {readTime && (
            <span className="flex items-center gap-1">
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
              {readTime}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
