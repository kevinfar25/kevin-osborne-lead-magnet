import { NextRequest, NextResponse } from 'next/server';
import { getLead } from '@/lib/db/queries';

interface RouteContext {
  params: {
    id: string;
  };
}

/**
 * GET /api/leads/[id]/status
 * Check the current status of a lead
 * Used for polling from the frontend to track processing progress
 */
export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = context.params;

    // Validate ID format (basic check)
    if (!id || typeof id !== 'string') {
      return NextResponse.json(
        { error: 'Invalid lead ID' },
        { status: 400 }
      );
    }

    // Fetch lead from database
    const lead = await getLead(id);

    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }

    // Return status information
    return NextResponse.json({
      id: lead.id,
      status: lead.status,
      email: lead.email,
      website: lead.website,
      createdAt: lead.createdAt,
      analyzedAt: lead.analyzedAt,
      completedAt: lead.completedAt,
      hasReport: !!lead.report,
      hasTechStack: !!lead.techStack,
    });

  } catch (error) {
    console.error('Error fetching lead status:', error);

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
