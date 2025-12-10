import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PrismaClient } from '@prisma/client';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import TrackReportView from './TrackReportView';
import styles from './report.module.css';

const prisma = new PrismaClient();

interface PageProps {
  params: {
    id: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const lead = await prisma.lead.findUnique({
    where: { id: params.id },
  });

  if (!lead) {
    return {
      title: 'Report Not Found',
    };
  }

  return {
    title: 'Your Marketing Tech Stack Report',
    description: 'Personalized marketing technology recommendations and analysis',
    robots: 'noindex, nofollow', // Keep reports private
  };
}

export default async function ReportPage({ params }: PageProps) {
  // Fetch the lead and report from the database
  const lead = await prisma.lead.findUnique({
    where: { id: params.id },
  });

  // If lead doesn't exist, show 404
  if (!lead) {
    notFound();
  }

  // If report is not completed yet, show waiting message
  if (lead.status !== 'COMPLETED' || !lead.report) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <Card>
              <div className="text-center py-12">
                <div className="text-blue-600 mb-4">
                  <svg
                    className="w-16 h-16 mx-auto animate-spin"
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
                <h1 className="text-2xl font-bold text-slate-900 mb-2">
                  Report Generation In Progress
                </h1>
                <p className="text-slate-600 mb-4">
                  Your report is currently being generated. This usually takes 2-3
                  minutes.
                </p>
                <p className="text-sm text-slate-500">
                  Status: <span className="font-medium">{lead.status}</span>
                </p>
                <div className="mt-6">
                  <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                  >
                    Refresh Page
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      {/* Track report view */}
      <TrackReportView leadId={lead.id} />

      <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Your Tech Stack Report
                </h1>
                <p className="text-sm text-slate-600">
                  Generated {new Date(lead.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                    />
                  </svg>
                  Print
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    // Copy URL to clipboard
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                    />
                  </svg>
                  Share
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Report Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Report HTML */}
            <Card className="mb-8 prose prose-slate max-w-none">
              <div
                className={styles.reportContent}
                dangerouslySetInnerHTML={{ __html: lead.report }}
              />
            </Card>

            {/* CTA Section */}
            <Card className="bg-gradient-to-r from-blue-600 to-blue-700 border-0 text-white">
              <div className="text-center py-12">
                <h2 className="text-3xl font-bold mb-4">
                  Ready to Optimize Your Tech Stack?
                </h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  Schedule a free 30-minute consultation to discuss how to
                  implement these recommendations and accelerate your growth.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-blue-600 hover:bg-blue-50"
                    onClick={() =>
                      (window.location.href = '/book-consultation')
                    }
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Book Free Consultation
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white hover:text-blue-600"
                    onClick={() => (window.location.href = '/services')}
                  >
                    Learn About Our Services
                  </Button>
                </div>

                <div className="mt-8 pt-8 border-t border-blue-500">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <h3 className="font-semibold">Expert Guidance</h3>
                      </div>
                      <p className="text-sm text-blue-100">
                        Get personalized advice from tech stack specialists
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                        <h3 className="font-semibold">Proven Results</h3>
                      </div>
                      <p className="text-sm text-blue-100">
                        Strategies that have driven millions in revenue
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <h3 className="font-semibold">Fast Implementation</h3>
                      </div>
                      <p className="text-sm text-blue-100">
                        Start seeing improvements within weeks, not months
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-slate-500">
              <p>
                Questions about your report?{' '}
                <a
                  href="mailto:support@example.com"
                  className="text-blue-600 hover:underline"
                >
                  Contact us
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
