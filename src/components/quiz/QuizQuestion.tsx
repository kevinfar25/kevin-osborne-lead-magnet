'use client';

import { QuizOption } from '@/config/quiz-questions';
import { useState } from 'react';

interface QuizQuestionProps {
  question: string;
  options: QuizOption[];
  onAnswer: (value: string) => void;
  selectedValue?: string;
}

export function QuizQuestion({
  question,
  options,
  onAnswer,
  selectedValue,
}: QuizQuestionProps) {
  const [selected, setSelected] = useState<string | undefined>(selectedValue);

  const handleSelect = (value: string) => {
    setSelected(value);
  };

  const handleSubmit = () => {
    if (selected) {
      onAnswer(selected);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-8 text-center leading-tight">
        {question}
      </h2>

      <div className="flex flex-col gap-3 mb-8">
        {options.map((option, index) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`option-card w-full text-left p-5 rounded-xl ${
              selected === option.value ? 'selected' : ''
            }`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-0.5">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    selected === option.value
                      ? 'border-[var(--accent)] bg-[var(--accent)]'
                      : 'border-[var(--text-muted)]'
                  }`}
                >
                  {selected === option.value && (
                    <div className="w-2 h-2 bg-[var(--bg-primary)] rounded-full" />
                  )}
                </div>
              </div>
              <div className="flex-1">
                <div className="font-semibold text-[var(--text-primary)] mb-1">
                  {option.label}
                </div>
                {option.description && (
                  <div className="text-sm text-[var(--text-secondary)]">
                    {option.description}
                  </div>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className="btn-accent px-10 py-3.5 rounded-xl text-base"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
