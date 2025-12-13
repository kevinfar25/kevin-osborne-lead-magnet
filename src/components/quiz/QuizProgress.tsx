'use client';

interface QuizProgressProps {
  current: number;
  total: number;
}

export function QuizProgress({ current, total }: QuizProgressProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-medium text-[var(--text-secondary)]">
          Question <span className="text-[var(--text-primary)] font-mono">{current}</span> of{' '}
          <span className="font-mono">{total}</span>
        </span>
        <span className="text-sm font-medium text-[var(--accent)] font-mono">
          {Math.round(percentage)}%
        </span>
      </div>
      <div className="progress-track w-full rounded-full h-1.5">
        <div
          className="progress-fill h-full rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
