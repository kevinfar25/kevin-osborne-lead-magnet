import React from 'react';

export type BadgeVariant = 'editors-choice' | 'best-value' | 'top-rated' | 'featured' | 'new';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  variant: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Badge component for displaying review labels with variant-specific styling.
 * Uses the dark obsidian theme with appropriate gradient backgrounds per variant.
 */
export function Badge({
  variant,
  size = 'md',
  className = '',
  children,
}: BadgeProps) {
  // Size classes for padding and text
  const sizeClasses: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  };

  // Variant-specific gradient backgrounds and styling
  const variantClasses: Record<BadgeVariant, string> = {
    // Teal gradient for Editor's Choice - uses the primary accent color
    'editors-choice': 'bg-gradient-to-r from-[#00d4aa] to-[#00b894] text-[#07070a]',
    // Purple-ish gradient for Best Value
    'best-value': 'bg-gradient-to-r from-[#8b5cf6] to-[#a855f7] text-white',
    // Gold/amber gradient for Top Rated
    'top-rated': 'bg-gradient-to-r from-[#f59e0b] to-[#d97706] text-[#07070a]',
    // Blue gradient for Featured
    'featured': 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white',
    // Green gradient for New
    'new': 'bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white',
  };

  // Default labels if no children provided
  const defaultLabels: Record<BadgeVariant, string> = {
    'editors-choice': "Editor's Choice",
    'best-value': 'Best Value',
    'top-rated': 'Top Rated',
    'featured': 'Featured',
    'new': 'New',
  };

  const baseClasses =
    'inline-flex items-center justify-center font-semibold rounded-full whitespace-nowrap transition-all duration-200';

  // Glass card effect classes for subtle depth
  const glassEffect = 'shadow-md backdrop-blur-sm';

  return (
    <span
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${glassEffect} ${className}`}
    >
      {children || defaultLabels[variant]}
    </span>
  );
}

/**
 * Preset badge components for common use cases
 */
export function EditorsChoiceBadge({ size, className }: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="editors-choice" size={size} className={className} />;
}

export function BestValueBadge({ size, className }: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="best-value" size={size} className={className} />;
}

export function TopRatedBadge({ size, className }: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="top-rated" size={size} className={className} />;
}

export function FeaturedBadge({ size, className }: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="featured" size={size} className={className} />;
}

export function NewBadge({ size, className }: Omit<BadgeProps, 'variant'>) {
  return <Badge variant="new" size={size} className={className} />;
}
