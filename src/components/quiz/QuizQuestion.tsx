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
      <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
        {question}
      </h2>

      <div className="space-y-3 mb-8">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md ${
              selected === option.value
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-0.5">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selected === option.value
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {selected === option.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
              </div>
              <div className="ml-4 flex-1">
                <div className="font-semibold text-slate-900 mb-1">
                  {option.label}
                </div>
                {option.description && (
                  <div className="text-sm text-slate-600">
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
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:transform-none"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
