import React from 'react';

export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps {
  /** Rating value from 1-5, supports decimals (e.g., 4.5) */
  value: number;
  /** Whether to display the numeric value next to the stars */
  showValue?: boolean;
  /** Size of the stars */
  size?: RatingSize;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Star icon component that can be filled, half-filled, or empty.
 */
function StarIcon({
  fill,
  size,
}: {
  fill: 'full' | 'half' | 'empty';
  size: RatingSize;
}) {
  // Size mappings for the star SVG
  const sizeClasses: Record<RatingSize, string> = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  // Color for filled stars (teal accent #00d4aa)
  const filledColor = '#00d4aa';
  // Color for empty stars (gray #71717a - muted text color)
  const emptyColor = '#71717a';

  if (fill === 'empty') {
    return (
      <svg
        className={sizeClasses[size]}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          stroke={emptyColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }

  if (fill === 'half') {
    // Unique ID for the gradient to avoid conflicts
    const gradientId = `half-star-gradient-${Math.random().toString(36).substr(2, 9)}`;
    return (
      <svg
        className={sizeClasses[size]}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId}>
            <stop offset="50%" stopColor={filledColor} />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
        <path
          d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
          fill={`url(#${gradientId})`}
          stroke={filledColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Full star
  return (
    <svg
      className={sizeClasses[size]}
      viewBox="0 0 24 24"
      fill={filledColor}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        stroke={filledColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Rating component that displays a star rating from 1-5.
 * Supports decimal values (e.g., 4.5 shows 4 full stars and 1 half star).
 */
export function Rating({
  value,
  showValue = true,
  size = 'md',
  className = '',
}: RatingProps) {
  // Clamp value between 0 and 5
  const clampedValue = Math.max(0, Math.min(5, value));

  // Calculate full, half, and empty stars
  const fullStars = Math.floor(clampedValue);
  const hasHalfStar = clampedValue % 1 >= 0.25 && clampedValue % 1 < 0.75;
  const roundedUp = clampedValue % 1 >= 0.75;
  const adjustedFullStars = roundedUp ? fullStars + 1 : fullStars;
  const emptyStars = 5 - adjustedFullStars - (hasHalfStar ? 1 : 0);

  // Size mappings for the numeric value text
  const textSizeClasses: Record<RatingSize, string> = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  // Gap between stars
  const gapClasses: Record<RatingSize, string> = {
    sm: 'gap-0.5',
    md: 'gap-1',
    lg: 'gap-1',
  };

  return (
    <div
      className={`inline-flex items-center ${gapClasses[size]} ${className}`}
      role="img"
      aria-label={`Rating: ${clampedValue.toFixed(1)} out of 5 stars`}
    >
      {/* Stars container */}
      <div className={`inline-flex items-center ${gapClasses[size]}`}>
        {/* Full stars */}
        {Array.from({ length: adjustedFullStars }).map((_, index) => (
          <StarIcon key={`full-${index}`} fill="full" size={size} />
        ))}

        {/* Half star */}
        {hasHalfStar && <StarIcon fill="half" size={size} />}

        {/* Empty stars */}
        {Array.from({ length: emptyStars }).map((_, index) => (
          <StarIcon key={`empty-${index}`} fill="empty" size={size} />
        ))}
      </div>

      {/* Numeric value */}
      {showValue && (
        <span
          className={`${textSizeClasses[size]} font-medium text-[#f4f4f5] ml-1`}
        >
          {clampedValue.toFixed(1)}
        </span>
      )}
    </div>
  );
}
