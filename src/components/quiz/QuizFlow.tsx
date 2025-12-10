'use client';

import { useState, useEffect } from 'react';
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
      const response = await fetch('/api/submit-quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          websiteUrl: data.websiteUrl,
          answers,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit quiz');
      }

      const result = await response.json();
      setSubmissionId(result.id);

      // Start polling for analysis completion
      pollAnalysisStatus(result.id);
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
        const response = await fetch(`/api/submission-status/${id}`);

        if (!response.ok) {
          throw new Error('Failed to check submission status');
        }

        const data = await response.json();

        if (data.status === 'completed') {
          setReportUrl(`/report/${id}`);
          setState('complete');
        } else if (data.status === 'failed') {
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
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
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
                className="text-slate-600 hover:text-slate-900 font-medium flex items-center transition-colors"
              >
                <svg
                  className="w-5 h-5 mr-1"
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
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-center">{error}</p>
            </div>
          )}

          <div className="flex justify-center mt-6">
            <button
              onClick={() => setState('questions')}
              className="text-slate-600 hover:text-slate-900 font-medium flex items-center transition-colors"
            >
              <svg
                className="w-5 h-5 mr-1"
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
        <div className="bg-white rounded-2xl shadow-xl p-12 border border-slate-200 text-center">
          <div className="flex flex-col items-center">
            <div className="mb-6">
              <svg
                className="animate-spin h-16 w-16 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              Analyzing Your Responses
            </h2>
            <p className="text-slate-600 max-w-md mb-6">
              We&apos;re creating your personalized marketing tech stack report. This will only take a moment...
            </p>

            <div className="space-y-2 text-sm text-slate-500">
              <div className="flex items-center justify-center">
                <svg
                  className="w-5 h-5 mr-2 text-green-500"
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
              <div className="flex items-center justify-center">
                <svg
                  className="w-5 h-5 mr-2 text-green-500"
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
              <div className="flex items-center justify-center">
                <div className="w-5 h-5 mr-2 border-2 border-slate-300 rounded-full animate-pulse" />
                Generating recommendations
              </div>
            </div>
          </div>
        </div>
      )}

      {state === 'complete' && reportUrl && (
        <div className="bg-white rounded-2xl shadow-xl p-12 border border-slate-200 text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-green-600"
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

          <h2 className="text-3xl font-bold text-slate-900 mb-3">
            Your Report is Ready!
          </h2>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            We&apos;ve analyzed your responses and created a personalized marketing tech stack report just for you.
          </p>

          <a
            href={reportUrl}
            className="inline-block px-8 py-4 bg-blue-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
          >
            View Your Report
          </a>

          <p className="text-sm text-slate-500 mt-6">
            A copy has also been sent to your email
          </p>
        </div>
      )}
    </div>
  );
}
