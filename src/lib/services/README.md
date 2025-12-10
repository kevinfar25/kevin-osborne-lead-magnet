# Service Clients

This directory contains service client modules for external APIs used in the lead magnet tool.

## Services

### 1. Wappalyzer Service (`wappalyzer.ts`)

Analyzes websites to detect technologies used.

**API Reference:**
```typescript
analyzeWebsite(url: string): Promise<AnalyzeWebsiteResult>
```

**Features:**
- Calls self-hosted Wappalyzer API
- 30-second timeout for analysis
- Automatic URL normalization (adds https:// if missing)
- Technology categorization by type
- Graceful error handling

**Categories:**
- CMS (Content Management Systems)
- Analytics
- Marketing (automation, advertising, tag managers)
- E-commerce
- Hosting (PaaS, IaaS)
- JavaScript (frameworks, libraries)
- CSS (frameworks, font scripts)
- Programming Languages
- Databases
- CRM
- Email (transactional email)
- Payment Processors
- SEO Tools
- CDN
- Other

**Environment Variables:**
- `WAPPALYZER_API_URL` - URL of self-hosted Wappalyzer instance
- `WAPPALYZER_API_KEY` - API key for authentication

**Example:**
```typescript
import { analyzeWebsite } from '@/lib/services/wappalyzer';

const result = await analyzeWebsite('example.com');

if (result.success) {
  console.log('Technologies found:', result.technologies);
  console.log('CMS:', result.categorized.cms);
  console.log('Analytics:', result.categorized.analytics);
}
```

---

### 2. AI Service (`ai.ts`)

Generates personalized marketing tech stack reports using Claude AI.

**API Reference:**
```typescript
generateReport(input: GenerateReportInput): Promise<GenerateReportResult>
estimateReportCost(input: GenerateReportInput): number
```

**Features:**
- Uses Claude Sonnet 4 (claude-sonnet-4-20250514)
- 4096 max tokens for comprehensive reports
- Structured prompt engineering
- HTML-formatted report output
- Cost estimation helper

**Report Sections:**
1. Executive Summary
2. Current Tech Stack Analysis
3. Gap Analysis
4. Strategic Recommendations (with affiliate potential notes)
5. 90-Day Implementation Roadmap
6. Next Steps

**Environment Variables:**
- `ANTHROPIC_API_KEY` - Claude API key

**Example:**
```typescript
import { generateReport } from '@/lib/services/ai';

const result = await generateReport({
  website: 'example.com',
  quizAnswers: {
    businessType: 'E-commerce',
    teamSize: '5-10',
    goals: ['Increase conversions', 'Better analytics'],
  },
  techStack: categorizedTechStack,
});

if (result.success) {
  console.log('Report generated:', result.report);
}
```

---

### 3. Email Service (`email.ts`)

Sends personalized reports and notifications via Resend.

**API Reference:**
```typescript
sendReportEmail(input: SendReportEmailInput): Promise<SendReportEmailResult>
sendAdminNotification(data: AdminNotificationData): Promise<SendReportEmailResult>
```

**Features:**
- Professional HTML email templates
- Plain text fallback
- Email tracking tags
- Report preview in email
- Admin notifications
- Graceful error handling

**Email Template Sections:**
- Header with branding
- Personalized greeting
- Report highlights
- Executive summary preview
- CTA button to view full report
- Footer with contact info

**Environment Variables:**
- `RESEND_API_KEY` - Resend API key

**Example:**
```typescript
import { sendReportEmail, sendAdminNotification } from '@/lib/services/email';

// Send report to user
const result = await sendReportEmail({
  to: 'user@example.com',
  recipientName: 'John Doe',
  website: 'example.com',
  report: htmlReport,
  reportUrl: 'https://yourdomain.com/reports/abc123',
});

// Notify admin of new report
await sendAdminNotification({
  userEmail: 'user@example.com',
  website: 'example.com',
  reportId: 'abc123',
});
```

---

## Configuration

All services require environment variables. Copy `.env.example` to `.env` and fill in the values:

```bash
# Wappalyzer (self-hosted on Coolify)
WAPPALYZER_API_URL="https://wappalyzer.yourdomain.com"
WAPPALYZER_API_KEY="your-secure-key"

# AI
ANTHROPIC_API_KEY="sk-ant-..."

# Email
RESEND_API_KEY="re_..."
```

## Error Handling

All services return a consistent response structure:

```typescript
{
  success: boolean;
  data?: T;
  error?: string;
}
```

Always check the `success` field before accessing data:

```typescript
const result = await analyzeWebsite(url);

if (!result.success) {
  console.error('Error:', result.error);
  return;
}

// Safe to use result.technologies
```

## Type Safety

All services are fully typed with TypeScript. Import types as needed:

```typescript
import type {
  Technology,
  CategorizedTechStack,
  QuizAnswers,
  GenerateReportInput,
  SendReportEmailInput,
} from '@/lib/services';
```

## Testing

To test individual services:

```typescript
// Test Wappalyzer
const wappalyzerResult = await analyzeWebsite('anthropic.com');
console.log('Wappalyzer result:', wappalyzerResult);

// Test AI
const aiResult = await generateReport({
  website: 'anthropic.com',
  quizAnswers: { businessType: 'Technology' },
  techStack: wappalyzerResult.categorized,
});
console.log('AI result:', aiResult);

// Test Email
const emailResult = await sendReportEmail({
  to: 'test@example.com',
  website: 'anthropic.com',
  report: aiResult.report || '',
  reportUrl: 'https://example.com/reports/test',
});
console.log('Email result:', emailResult);
```

## Performance

- **Wappalyzer**: 10-30 seconds per analysis (depends on website)
- **AI**: 5-15 seconds per report generation
- **Email**: 1-2 seconds per send

Consider implementing these optimizations:
- Cache Wappalyzer results for same domain
- Queue email sending for non-blocking
- Rate limit report generation

## Costs

Approximate costs per report:

- **Wappalyzer**: Self-hosted, no per-request cost
- **Claude AI**: ~$0.06 per report (at 4K tokens)
- **Resend**: First 3,000 emails/month free

Total: ~$0.06 per lead (excluding email cost within free tier)

## Support

For issues or questions:
- Check environment variables are set correctly
- Review error messages in console
- Verify API keys are valid
- Check service status (Resend, Anthropic)
