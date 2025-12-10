import { NextRequest, NextResponse } from 'next/server';
import { leadSubmissionSchema } from '@/lib/utils/validation';
import { createLead, updateLead, LeadStatus } from '@/lib/db/queries';
import { analyzeWebsite } from '@/lib/services/wappalyzer';
import { generateReport } from '@/lib/services/ai';

/**
 * Process lead asynchronously: analyze website and generate report
 * This runs in the background without blocking the API response
 */
async function processLead(leadId: string, website: string, quizAnswers: any) {
  try {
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
      return;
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
      return;
    }

    // Save report and mark as completed
    await updateLead(leadId, {
      report: reportResult.report,
      status: LeadStatus.COMPLETED,
      completedAt: new Date(),
    });

    console.log(`[Lead ${leadId}] Report generated successfully`);

  } catch (error) {
    console.error(`[Lead ${leadId}] Unexpected error during processing:`, error);
    await updateLead(leadId, {
      status: LeadStatus.FAILED,
    }).catch(updateError => {
      console.error(`[Lead ${leadId}] Failed to update status to FAILED:`, updateError);
    });
  }
}

/**
 * POST /api/leads
 * Create a new lead and trigger async processing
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

    // Trigger async processing (fire-and-forget)
    processLead(lead.id, website, quizAnswers).catch(error => {
      console.error(`Failed to start processing for lead ${lead.id}:`, error);
    });

    // Return immediate response
    return NextResponse.json(
      {
        leadId: lead.id,
        status: lead.status,
        message: 'Lead created successfully. Processing your report...',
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
