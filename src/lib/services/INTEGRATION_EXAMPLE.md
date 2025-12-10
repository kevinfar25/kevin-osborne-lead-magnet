# Service Integration Example

This document shows how to use all three service clients together in a typical lead magnet flow.

## Complete Flow Example

```typescript
import {
  analyzeWebsite,
  generateReport,
  sendReportEmail,
  sendAdminNotification,
  type QuizAnswers,
} from '@/lib/services';

/**
 * Complete lead magnet flow:
 * 1. Analyze website tech stack
 * 2. Generate personalized report
 * 3. Send report to user
 * 4. Notify admin
 */
async function processLeadMagnet(data: {
  email: string;
  name: string;
  website: string;
  quizAnswers: QuizAnswers;
  reportId: string;
  reportUrl: string;
}) {
  const { email, name, website, quizAnswers, reportId, reportUrl } = data;

  try {
    // Step 1: Analyze website technology stack
    console.log('Analyzing website:', website);
    const techAnalysis = await analyzeWebsite(website);

    if (!techAnalysis.success) {
      throw new Error(`Tech analysis failed: ${techAnalysis.error}`);
    }

    console.log('Found technologies:', techAnalysis.technologies.length);

    // Step 2: Generate personalized report using AI
    console.log('Generating report...');
    const reportGeneration = await generateReport({
      website,
      quizAnswers,
      techStack: techAnalysis.categorized,
    });

    if (!reportGeneration.success) {
      throw new Error(`Report generation failed: ${reportGeneration.error}`);
    }

    console.log('Report generated successfully');

    // Step 3: Send report to user via email
    console.log('Sending report email to:', email);
    const emailResult = await sendReportEmail({
      to: email,
      recipientName: name,
      website,
      report: reportGeneration.report!,
      reportUrl,
    });

    if (!emailResult.success) {
      console.error('Email send failed:', emailResult.error);
      // Don't throw - we still want to notify admin and save the report
    }

    // Step 4: Notify admin of new lead
    console.log('Notifying admin...');
    await sendAdminNotification({
      userEmail: email,
      website,
      reportId,
    });

    return {
      success: true,
      technologies: techAnalysis.technologies,
      report: reportGeneration.report,
      emailSent: emailResult.success,
    };
  } catch (error) {
    console.error('Error processing lead magnet:', error);
    throw error;
  }
}

// Usage in API route
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, website, quizAnswers } = body;

    // Generate unique report ID
    const reportId = generateReportId();
    const reportUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/reports/${reportId}`;

    // Process the lead magnet
    const result = await processLeadMagnet({
      email,
      name,
      website,
      quizAnswers,
      reportId,
      reportUrl,
    });

    return Response.json({
      success: true,
      message: 'Report generated and sent successfully',
      reportUrl,
    });
  } catch (error) {
    console.error('API error:', error);
    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}

function generateReportId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
```

## Step-by-Step Integration

### 1. Wappalyzer Analysis

```typescript
import { analyzeWebsite } from '@/lib/services/wappalyzer';

const result = await analyzeWebsite('example.com');

// Result structure:
{
  success: true,
  technologies: [
    {
      name: 'WordPress',
      categories: [{ id: 1, slug: 'cms', name: 'CMS' }],
      version: '6.4',
    },
    // ... more technologies
  ],
  categorized: {
    cms: [/* WordPress */],
    analytics: [/* Google Analytics */],
    marketing: [/* Meta Pixel */],
    // ... other categories
  }
}
```

### 2. AI Report Generation

```typescript
import { generateReport } from '@/lib/services/ai';

const report = await generateReport({
  website: 'example.com',
  quizAnswers: {
    businessType: 'E-commerce',
    industry: 'Fashion',
    teamSize: '5-10',
    currentChallenges: ['Low conversion rate', 'Poor attribution'],
    goals: ['Increase sales', 'Better customer insights'],
    budget: '$1000-5000/month',
    timeline: '3 months',
    technicalExpertise: 'Intermediate',
  },
  techStack: result.categorized,
});

// Report structure:
{
  success: true,
  report: '<section>...</section>...', // HTML report
}
```

### 3. Email Delivery

```typescript
import { sendReportEmail } from '@/lib/services/email';

const emailResult = await sendReportEmail({
  to: 'user@example.com',
  recipientName: 'John Doe',
  website: 'example.com',
  report: report.report!,
  reportUrl: 'https://yourdomain.com/reports/abc123',
});

// Result:
{
  success: true,
  messageId: 'msg_abc123',
}
```

### 4. Admin Notification

```typescript
import { sendAdminNotification } from '@/lib/services/email';

await sendAdminNotification({
  userEmail: 'user@example.com',
  website: 'example.com',
  reportId: 'abc123',
});
```

## Error Handling Best Practices

```typescript
async function robustLeadMagnetFlow(data: LeadMagnetData) {
  const errors: string[] = [];
  let techStack = null;
  let report = null;

  // Step 1: Tech Analysis (critical)
  try {
    const techAnalysis = await analyzeWebsite(data.website);
    if (!techAnalysis.success) {
      errors.push(`Tech analysis: ${techAnalysis.error}`);
      // Use empty tech stack as fallback
      techStack = transformTechStack([]);
    } else {
      techStack = techAnalysis.categorized;
    }
  } catch (error) {
    errors.push(`Tech analysis exception: ${error}`);
    techStack = transformTechStack([]);
  }

  // Step 2: Report Generation (critical)
  try {
    const reportResult = await generateReport({
      website: data.website,
      quizAnswers: data.quizAnswers,
      techStack: techStack!,
    });

    if (!reportResult.success) {
      throw new Error(reportResult.error || 'Report generation failed');
    }

    report = reportResult.report;
  } catch (error) {
    errors.push(`Report generation: ${error}`);
    // Cannot continue without report
    throw new Error('Critical: Report generation failed');
  }

  // Step 3: Email Send (non-critical)
  try {
    const emailResult = await sendReportEmail({
      to: data.email,
      recipientName: data.name,
      website: data.website,
      report: report!,
      reportUrl: data.reportUrl,
    });

    if (!emailResult.success) {
      errors.push(`Email send: ${emailResult.error}`);
    }
  } catch (error) {
    errors.push(`Email exception: ${error}`);
    // Continue anyway - user can access via URL
  }

  // Step 4: Admin Notification (non-critical)
  try {
    await sendAdminNotification({
      userEmail: data.email,
      website: data.website,
      reportId: data.reportId,
    });
  } catch (error) {
    // Silently fail - not critical
    console.error('Admin notification failed:', error);
  }

  return {
    success: errors.length === 0,
    report,
    errors: errors.length > 0 ? errors : undefined,
  };
}
```

## Performance Optimization

### Parallel Execution (where possible)

```typescript
// If quiz answers don't depend on tech stack, analyze in parallel
const [techAnalysis, quizValidation] = await Promise.all([
  analyzeWebsite(website),
  validateQuizAnswers(quizAnswers),
]);
```

### Caching Tech Stack Analysis

```typescript
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL,
  token: process.env.UPSTASH_REDIS_TOKEN,
});

async function getCachedTechStack(website: string) {
  // Check cache first (24 hour TTL)
  const cached = await redis.get(`techstack:${website}`);
  if (cached) {
    return JSON.parse(cached as string);
  }

  // Analyze and cache
  const result = await analyzeWebsite(website);
  if (result.success) {
    await redis.setex(
      `techstack:${website}`,
      86400, // 24 hours
      JSON.stringify(result)
    );
  }

  return result;
}
```

### Background Job Processing

```typescript
// In API route - respond immediately
export async function POST(request: Request) {
  const body = await request.json();

  // Queue the job
  await queueReportGeneration(body);

  return Response.json({
    success: true,
    message: 'Your report is being generated. You will receive an email shortly.',
  });
}

// In background worker
async function processReportQueue(job: ReportJob) {
  const result = await processLeadMagnet(job.data);
  // Email will be sent automatically
}
```

## Testing

```typescript
// Mock services for testing
jest.mock('@/lib/services/wappalyzer');
jest.mock('@/lib/services/ai');
jest.mock('@/lib/services/email');

describe('Lead Magnet Flow', () => {
  it('should process complete flow successfully', async () => {
    // Mock tech analysis
    (analyzeWebsite as jest.Mock).mockResolvedValue({
      success: true,
      technologies: mockTechnologies,
      categorized: mockCategorizedStack,
    });

    // Mock report generation
    (generateReport as jest.Mock).mockResolvedValue({
      success: true,
      report: mockReport,
    });

    // Mock email send
    (sendReportEmail as jest.Mock).mockResolvedValue({
      success: true,
      messageId: 'test-123',
    });

    const result = await processLeadMagnet(mockData);

    expect(result.success).toBe(true);
    expect(analyzeWebsite).toHaveBeenCalledWith(mockData.website);
    expect(generateReport).toHaveBeenCalled();
    expect(sendReportEmail).toHaveBeenCalled();
  });
});
```

## Environment Variables

Ensure all required environment variables are set:

```bash
# .env.local
WAPPALYZER_API_URL=https://wappalyzer.yourdomain.com
WAPPALYZER_API_KEY=your-secure-key
ANTHROPIC_API_KEY=sk-ant-...
RESEND_API_KEY=re_...
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## Rate Limiting

Consider rate limiting to prevent abuse:

```typescript
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '1 h'), // 10 reports per hour
});

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'unknown';
  const { success } = await ratelimit.limit(ip);

  if (!success) {
    return Response.json(
      { error: 'Rate limit exceeded. Please try again later.' },
      { status: 429 }
    );
  }

  // Continue with report generation
}
```

## Monitoring & Logging

```typescript
// Add telemetry
import * as Sentry from '@sentry/nextjs';

async function processWithTelemetry(data: LeadMagnetData) {
  const transaction = Sentry.startTransaction({
    op: 'lead-magnet',
    name: 'Process Lead Magnet',
  });

  try {
    const techSpan = transaction.startChild({ op: 'wappalyzer' });
    const techResult = await analyzeWebsite(data.website);
    techSpan.finish();

    const aiSpan = transaction.startChild({ op: 'ai' });
    const reportResult = await generateReport({
      website: data.website,
      quizAnswers: data.quizAnswers,
      techStack: techResult.categorized,
    });
    aiSpan.finish();

    const emailSpan = transaction.startChild({ op: 'email' });
    await sendReportEmail({
      to: data.email,
      report: reportResult.report!,
      reportUrl: data.reportUrl,
    });
    emailSpan.finish();

    transaction.finish();
  } catch (error) {
    Sentry.captureException(error);
    transaction.finish();
    throw error;
  }
}
```
