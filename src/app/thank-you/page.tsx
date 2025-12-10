'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { LoadingState } from '@/components/ui/LoadingState';
import { Button } from '@/components/ui/Button';

type LeadStatus = 'PENDING' | 'ANALYZING' | 'GENERATING_REPORT' | 'COMPLETED' | 'FAILED';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const leadId = searchParams.get('leadId');
  const [status, setStatus] = useState<LeadStatus>('ANALYZING');
  const [email, setEmail] = useState<string>('');
  const [reportId, setReportId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!leadId) {
      setError('No lead ID provided');
      return;
    }

    // Poll for status updates
    const pollStatus = async () => {
      try {
        const response = await fetch(`/api/leads/${leadId}/status`);
        if (!response.ok) {
          throw new Error('Failed to fetch status');
        }

        const data = await response.json();
        setStatus(data.status);
        setEmail(data.email || '');

        if (data.status === 'COMPLETED') {
          setReportId(data.id);
        } else if (data.status === 'FAILED') {
          setError('Report generation failed. Please contact support.');
        }
      } catch (err) {
        console.error('Error polling status:', err);
      }
    };

    pollStatus();

    const interval = setInterval(() => {
      if (status !== 'COMPLETED' && status !== 'FAILED') {
        pollStatus();
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [leadId, status]);

  const getStatusMessage = () => {
    switch (status) {
      case 'ANALYZING':
        return {
          title: 'Analyzing Your Tech Stack',
          message: 'We are analyzing your website and quiz responses...',
          submessage: 'This usually takes 1-2 minutes',
        };
      case 'GENERATING_REPORT':
        return {
          title: 'Generating Your Report',
          message: 'Creating your personalized recommendations...',
          submessage: 'Almost done! Just putting the finishing touches',
        };
      case 'COMPLETED':
        return {
          title: 'Your Report is Ready!',
          message: 'Download your personalized tech stack report',
          submessage: null,
        };
      case 'FAILED':
        return {
          title: 'Something Went Wrong',
          message: 'We encountered an error generating your report',
          submessage: 'Please contact support and reference ID: ' + leadId,
        };
      default:
        return {
          title: 'Processing Your Submission',
          message: 'Please wait while we process your information...',
          submessage: null,
        };
    }
  };

  const statusInfo = getStatusMessage();

  if (!leadId) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <div className="text-center py-8">
            <div className="text-red-600 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              Invalid Request
            </h1>
            <p className="text-slate-600 mb-6">
              No lead ID was provided. Please submit the quiz again.
            </p>
            <Button onClick={() => (window.location.href = '/')}>
              Return to Quiz
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <div className="text-center py-8">
            <div className="text-red-600 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {statusInfo.title}
            </h1>
            <p className="text-slate-600 mb-6">{error}</p>
            <Button variant="secondary" onClick={() => (window.location.href = '/')}>
              Return to Home
            </Button>
          </div>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Thank You!
          </h1>
          <p className="text-xl text-slate-600">
            Your submission has been received
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="mb-8">
            {status === 'COMPLETED' ? (
              <div className="text-center py-8">
                <div className="text-green-600 mb-4">
                  <svg
                    className="w-16 h-16 mx-auto"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  {statusInfo.title}
                </h2>
                <p className="text-slate-600 mb-6">
                  Your personalized marketing tech stack report is ready for{' '}
                  <strong>{email}</strong>
                </p>

                {reportId && (
                  <div className="space-y-4">
                    <Button
                      size="lg"
                      onClick={() => (window.location.href = `/report/${reportId}`)}
                    >
                      View & Download Report
                    </Button>
                    <p className="text-sm text-slate-500">
                      You can view your report online or download it as a PDF
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-8">
                <LoadingState
                  message={statusInfo.message}
                  submessage={statusInfo.submessage || undefined}
                  size="lg"
                />

                {email && (
                  <div className="mt-8 pt-8 border-t border-slate-200">
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <p className="text-sm text-slate-700">
                        Generating report for{' '}
                        <strong className="text-slate-900">{email}</strong>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Card>

          {status !== 'COMPLETED' && status !== 'FAILED' && (
            <Card variant="ghost" className="mb-8">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                What happens next?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="text-slate-700">
                      We analyze your website to identify your current tech stack
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="text-slate-700">
                      We generate personalized recommendations based on your goals
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold mt-0.5">
                    3
                  </div>
                  <div>
                    <p className="text-slate-700">
                      You can view and download your comprehensive report
                    </p>
                  </div>
                </li>
              </ul>
            </Card>
          )}

          {status === 'COMPLETED' && (
            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 border-0 text-white">
              <div className="text-center py-8">
                <h3 className="text-2xl font-bold mb-2">
                  Want Expert Help Implementing These Recommendations?
                </h3>
                <p className="text-blue-100 mb-6">
                  Schedule a free 30-minute consultation to discuss your tech stack
                  and growth strategy
                </p>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => (window.location.href = '/book-consultation')}
                >
                  Book Free Consultation
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </main>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center">
          <LoadingState message="Loading..." size="lg" />
        </main>
      }
    >
      <ThankYouContent />
    </Suspense>
  );
}
