import { NextRequest, NextResponse } from 'next/server';
import { leadSubmissionSchema } from '@/lib/utils/validation';
import { createLead, updateLead, LeadStatus } from '@/lib/db/queries';
import { analyzeWebsite } from '@/lib/services/wappalyzer';
import { generateReport } from '@/lib/services/ai';

/**
 * Process lead: analyze website and generate report
 * Runs synchronously to work with Vercel serverless functions
 */
async function processLead(leadId: string, website: string, quizAnswers: any) {
  // Step 1: Update status to ANALYZING
  await updateLead(leadId, {
    status: LeadStatus.ANALYZING,
  });

  // Step 2: Analyze website with Wappalyzer
  console.log(`[Lead ${leadId}] Analyzing website: ${website}`);
  const analysisResult = await analyzeWebsite(website);

  if (!analysisResult.success) {
    console.error(`[Lead ${leadId}] Wappalyzer analysis failed:`, analysisResult.error);
    await updateLead(leadId, {
      status: LeadStatus.FAILED,
    });
    return { success: false, error: 'Website analysis failed' };
  }

  // Save tech stack and update status
  await updateLead(leadId, {
    techStack: analysisResult.categorized as any,
    analyzedAt: new Date(),
    status: LeadStatus.GENERATING_REPORT,
  });

  // Step 3: Generate AI report
  console.log(`[Lead ${leadId}] Generating AI report`);
  const reportResult = await generateReport({
    website,
    quizAnswers,
    techStack: analysisResult.categorized,
  });

  if (!reportResult.success || !reportResult.report) {
    console.error(`[Lead ${leadId}] Report generation failed:`, reportResult.error);
    await updateLead(leadId, {
      status: LeadStatus.FAILED,
    });
    return { success: false, error: reportResult.error || 'Report generation failed' };
  }

  // Save report and mark as completed
  await updateLead(leadId, {
    report: reportResult.report,
    status: LeadStatus.COMPLETED,
    completedAt: new Date(),
  });

  console.log(`[Lead ${leadId}] Report generated successfully`);
  return { success: true };
}

/**
 * POST /api/leads
 * Create a new lead and process synchronously
 */
export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json();
    const validationResult = leadSubmissionSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          details: validationResult.error.errors,
        },
        { status: 400 }
      );
    }

    const { email, website, quizAnswers } = validationResult.data;

    // Extract metadata from request
    const ipAddress = request.headers.get('x-forwarded-for') ||
                     request.headers.get('x-real-ip') ||
                     undefined;
    const userAgent = request.headers.get('user-agent') || undefined;
    const referrer = request.headers.get('referer') || undefined;

    // Create lead in database
    const lead = await createLead({
      email,
      website,
      quizAnswers: quizAnswers as any,
      ipAddress,
      userAgent,
      referrer,
    });

    // Process synchronously (Vercel serverless requires this)
    const result = await processLead(lead.id, website, quizAnswers);

    if (!result.success) {
      return NextResponse.json(
        {
          leadId: lead.id,
          status: LeadStatus.FAILED,
          error: result.error,
        },
        { status: 500 }
      );
    }

    // Return success response
    return NextResponse.json(
      {
        leadId: lead.id,
        status: LeadStatus.COMPLETED,
        message: 'Report generated successfully!',
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error creating lead:', error);

    // Handle specific error types
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Increase function timeout for Vercel (max 60s on Hobby, 300s on Pro)
export const maxDuration = 60;
