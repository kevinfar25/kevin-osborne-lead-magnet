'use client';

import React from 'react';

interface LoadingStateProps {
  message?: string;
  submessage?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingState({
  message = 'Loading...',
  submessage,
  size = 'md',
}: LoadingStateProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative">
        {/* Spinner */}
        <div
          className={`${sizeClasses[size]} border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin`}
        />

        {/* Pulse effect */}
        <div
          className={`${sizeClasses[size]} absolute inset-0 border-4 border-blue-600 rounded-full opacity-20 animate-ping`}
        />
      </div>

      {/* Messages */}
      {message && (
        <p
          className={`mt-4 font-medium text-slate-900 ${textSizeClasses[size]}`}
        >
          {message}
        </p>
      )}

      {submessage && (
        <p className="mt-2 text-sm text-slate-600 text-center max-w-sm">
          {submessage}
        </p>
      )}

      {/* Progress dots */}
      <div className="flex gap-1 mt-4">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
}

interface LoadingOverlayProps extends LoadingStateProps {
  fullScreen?: boolean;
}

export function LoadingOverlay({
  fullScreen = false,
  ...props
}: LoadingOverlayProps) {
  const containerClasses = fullScreen
    ? 'fixed inset-0 z-50'
    : 'absolute inset-0 z-10';

  return (
    <div className={`${containerClasses} bg-white bg-opacity-90 backdrop-blur-sm`}>
      <div className="flex items-center justify-center h-full">
        <LoadingState {...props} />
      </div>
    </div>
  );
}

// Skeleton loader for content
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
}

export function Skeleton({ className = '', variant = 'text' }: SkeletonProps) {
  const variantClasses = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return (
    <div
      className={`animate-pulse bg-slate-200 ${variantClasses[variant]} ${className}`}
    />
  );
}

// Progress bar for multi-step processes
interface ProgressBarProps {
  current: number;
  total: number;
  message?: string;
  showPercentage?: boolean;
}

export function ProgressBar({
  current,
  total,
  message,
  showPercentage = true,
}: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      {(message || showPercentage) && (
        <div className="flex justify-between items-center mb-2">
          {message && <span className="text-sm text-slate-600">{message}</span>}
          {showPercentage && (
            <span className="text-sm font-medium text-slate-900">
              {percentage}%
            </span>
          )}
        </div>
      )}

      <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-blue-600 h-full rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {total > 1 && (
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-slate-500">
            Step {current} of {total}
          </span>
        </div>
      )}
    </div>
  );
}
