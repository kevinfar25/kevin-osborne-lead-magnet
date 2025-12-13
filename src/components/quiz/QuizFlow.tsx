'use client';

import { useState } from 'react';
import { quizQuestions } from '@/config/quiz-questions';
import { QuizProgress } from './QuizProgress';
import { QuizQuestion } from './QuizQuestion';
import { LeadCaptureForm } from '../forms/LeadCaptureForm';

type QuizState = 'questions' | 'capture' | 'processing' | 'complete';

interface QuizAnswers {
  [key: string]: string;
}

export function QuizFlow() {
  const [state, setState] = useState<QuizState>('questions');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reportUrl, setReportUrl] = useState<string | null>(null);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;

  const handleAnswer = (value: string) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: value,
    };
    setAnswers(newAnswers);

    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setState('capture');
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleLeadCapture = async (data: { email: string; websiteUrl: string }) => {
    setState('processing');
    setError(null);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          website: data.websiteUrl,
          quizAnswers: answers,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit quiz');
      }

      const result = await response.json();
      setSubmissionId(result.leadId);

      // Start polling for analysis completion
      pollAnalysisStatus(result.leadId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setState('capture');
    }
  };

  const pollAnalysisStatus = async (id: string) => {
    const maxAttempts = 60; // Poll for up to 2 minutes
    let attempts = 0;

    const poll = async () => {
      try {
        const response = await fetch(`/api/leads/${id}/status`);

        if (!response.ok) {
          throw new Error('Failed to check submission status');
        }

        const data = await response.json();

        if (data.status === 'COMPLETED') {
          setReportUrl(`/report/${id}`);
          setState('complete');
        } else if (data.status === 'FAILED') {
          throw new Error('Analysis failed. Please try again.');
        } else if (attempts < maxAttempts) {
          attempts++;
          setTimeout(poll, 2000); // Poll every 2 seconds
        } else {
          throw new Error('Analysis is taking longer than expected. Please check your email.');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setState('capture');
      }
    };

    poll();
  };

  return (
    <div className="w-full">
      {state === 'questions' && (
        <div className="glass-card rounded-2xl p-8 md:p-10">
          <QuizProgress current={currentQuestionIndex + 1} total={totalQuestions} />

          <QuizQuestion
            question={currentQuestion.question}
            options={currentQuestion.options}
            onAnswer={handleAnswer}
            selectedValue={answers[currentQuestion.id]}
          />

          {currentQuestionIndex > 0 && (
            <div className="flex justify-center mt-6">
              <button
                onClick={handleBack}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium flex items-center gap-2 transition-colors"
              >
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
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Back
              </button>
            </div>
          )}
        </div>
      )}

      {state === 'capture' && (
        <div>
          <LeadCaptureForm onSubmit={handleLeadCapture} isLoading={false} />

          {error && (
            <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
              <p className="text-red-400 text-center text-sm">{error}</p>
            </div>
          )}

          <div className="flex justify-center mt-6">
            <button
              onClick={() => setState('questions')}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium flex items-center gap-2 transition-colors"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Questions
            </button>
          </div>
        </div>
      )}

      {state === 'processing' && (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="flex flex-col items-center">
            <div className="mb-8">
              <div className="w-16 h-16 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">
              Analyzing Your Responses
            </h2>
            <p className="text-[var(--text-secondary)] max-w-md mb-8">
              We&apos;re creating your personalized marketing tech stack report. This will only take a moment...
            </p>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                <svg
                  className="w-5 h-5 text-[var(--accent)]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Analyzing your business profile
              </div>
              <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                <svg
                  className="w-5 h-5 text-[var(--accent)]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Matching tools to your needs
              </div>
              <div className="flex items-center gap-3 text-[var(--text-muted)]">
                <div className="w-5 h-5 rounded-full border-2 border-[var(--text-muted)] border-t-transparent animate-spin" />
                Generating recommendations
              </div>
            </div>
          </div>
        </div>
      )}

      {state === 'complete' && reportUrl && (
        <div className="glass-card rounded-2xl p-12 text-center">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-[var(--accent-muted)] flex items-center justify-center animate-pulse-glow">
              <svg
                className="w-10 h-10 text-[var(--accent)]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            Your Report is Ready!
          </h2>
          <p className="text-[var(--text-secondary)] mb-10 max-w-md mx-auto">
            We&apos;ve analyzed your responses and created a personalized marketing tech stack report just for you.
          </p>

          <a
            href={reportUrl}
            className="btn-accent inline-block px-10 py-4 rounded-xl text-lg"
          >
            View Your Report
          </a>

          <p className="text-sm text-[var(--text-muted)] mt-8">
            A copy has also been sent to your email
          </p>
        </div>
      )}
    </div>
  );
}
