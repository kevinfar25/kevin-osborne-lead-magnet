'use client';

import { useEffect } from 'react';

interface TrackReportViewProps {
  leadId: string;
}

export default function TrackReportView({ leadId }: TrackReportViewProps) {
  useEffect(() => {
    // Track the report view
    const trackView = async () => {
      try {
        await fetch(`/api/leads/${leadId}/track`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'REPORT_VIEWED',
            data: {
              timestamp: new Date().toISOString(),
              userAgent: navigator.userAgent,
              referrer: document.referrer,
            },
          }),
        });
      } catch (error) {
        // Silently fail - analytics shouldn't break the user experience
        console.error('Failed to track report view:', error);
      }
    };

    trackView();
  }, [leadId]);

  // This component doesn't render anything
  return null;
}
