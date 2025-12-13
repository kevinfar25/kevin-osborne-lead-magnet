import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PrismaClient } from '@prisma/client';
import TrackReportView from './TrackReportView';
import { RefreshButton, PrintButton, ShareButton, DownloadPDFButton, BookConsultationButton, LearnMoreButton } from './ReportActions';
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
      <main className="min-h-screen pt-20" style={{ background: '#07070a' }}>
        <div className="container mx-auto px-4 py-12" style={{ background: '#07070a' }}>
          <div className="max-w-2xl mx-auto" style={{ background: '#07070a' }}>
            <div className="glass-card p-8">
              <div className="text-center py-12">
                <div className="text-[var(--accent)] mb-4">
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
                <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                  Report Generation In Progress
                </h1>
                <p className="text-[var(--text-secondary)] mb-4">
                  Your report is currently being generated. This usually takes 2-3
                  minutes.
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  Status: <span className="font-medium text-[var(--accent)]">{lead.status}</span>
                </p>
                <div className="mt-6">
                  <RefreshButton />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      {/* Track report view */}
      <TrackReportView leadId={lead.id} />

      <main className="min-h-screen pt-24" style={{ background: '#07070a' }}>
        {/* Report Content */}
        <div className="container mx-auto px-4 py-8" style={{ background: '#07070a' }}>
          <div className="max-w-4xl mx-auto" style={{ background: '#07070a' }}>
            {/* Report Card with Header */}
            <div className="glass-card mb-8">
              {/* Header inside the card */}
              <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-bold text-white">
                    Your Tech Stack Report
                  </h1>
                  <p className="text-sm text-gray-400">
                    Generated {new Date(lead.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <PrintButton />
                  <ShareButton />
                  <DownloadPDFButton />
                </div>
              </div>
              {/* Report Content */}
              <div
                className={styles.reportContent}
                dangerouslySetInnerHTML={{
                  __html: lead.report
                    .replace(/^```html\s*/i, '')
                    .replace(/^```\s*/gm, '')
                    .replace(/\s*```$/g, '')
                    .trim()
                }}
              />
            </div>

            {/* CTA Section */}
            <div className="glass-card border-[var(--accent)] bg-[var(--accent-muted)]">
              <div className="text-center py-12 px-6">
                <h2 className="text-3xl font-bold mb-4 text-[var(--text-primary)]">
                  Ready to Optimize Your Tech Stack?
                </h2>
                <p className="text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                  Schedule a free 30-minute consultation to discuss how to
                  implement these recommendations and accelerate your growth.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <BookConsultationButton />
                  <LearnMoreButton />
                </div>

                <div className="mt-8 pt-8 border-t border-[var(--border)]">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg
                          className="w-5 h-5 text-[var(--accent)]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <h3 className="font-semibold text-[var(--text-primary)]">Expert Guidance</h3>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Get personalized advice from tech stack specialists
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg
                          className="w-5 h-5 text-[var(--accent)]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                        <h3 className="font-semibold text-[var(--text-primary)]">Proven Results</h3>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Strategies that have driven millions in revenue
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <svg
                          className="w-5 h-5 text-[var(--accent)]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <h3 className="font-semibold text-[var(--text-primary)]">Fast Implementation</h3>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)]">
                        Start seeing improvements within weeks, not months
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-[var(--text-muted)]">
              <p>
                Questions about your report?{' '}
                <a
                  href="mailto:support@example.com"
                  className="text-[var(--accent)] hover:underline"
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
