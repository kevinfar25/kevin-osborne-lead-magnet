# Service Clients - Quick Reference

## Import

```typescript
import {
  // Wappalyzer
  analyzeWebsite,
  transformTechStack,

  // AI
  generateReport,
  estimateReportCost,

  // Email
  sendReportEmail,
  sendAdminNotification,

  // Types
  type Technology,
  type CategorizedTechStack,
  type QuizAnswers,
  type GenerateReportInput,
  type SendReportEmailInput,
} from '@/lib/services';
```

## Quick Usage

### 1. Analyze Website

```typescript
const result = await analyzeWebsite('example.com');

if (result.success) {
  console.log(result.categorized.cms);      // [{ name: 'WordPress', ... }]
  console.log(result.categorized.analytics); // [{ name: 'Google Analytics', ... }]
}
```

### 2. Generate Report

```typescript
const report = await generateReport({
  website: 'example.com',
  quizAnswers: {
    businessType: 'E-commerce',
    goals: ['Increase conversions'],
  },
  techStack: result.categorized,
});

if (report.success) {
  console.log(report.report); // HTML report
}
```

### 3. Send Email

```typescript
await sendReportEmail({
  to: 'user@example.com',
  recipientName: 'John',
  website: 'example.com',
  report: report.report!,
  reportUrl: 'https://yourdomain.com/reports/123',
});
```

### 4. Notify Admin

```typescript
await sendAdminNotification({
  userEmail: 'user@example.com',
  website: 'example.com',
  reportId: '123',
});
```

## Environment Variables

```bash
WAPPALYZER_API_URL=https://wappalyzer.yourdomain.com
WAPPALYZER_API_KEY=your-key
ANTHROPIC_API_KEY=sk-ant-...
RESEND_API_KEY=re_...
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
```

## Complete Example

```typescript
export async function POST(req: Request) {
  const { email, name, website, quizAnswers } = await req.json();

  // 1. Analyze tech stack
  const tech = await analyzeWebsite(website);
  if (!tech.success) throw new Error(tech.error);

  // 2. Generate report
  const report = await generateReport({
    website,
    quizAnswers,
    techStack: tech.categorized,
  });
  if (!report.success) throw new Error(report.error);

  // 3. Send email
  const reportUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/reports/${reportId}`;
  await sendReportEmail({
    to: email,
    recipientName: name,
    website,
    report: report.report!,
    reportUrl,
  });

  // 4. Notify admin
  await sendAdminNotification({
    userEmail: email,
    website,
    reportId,
  });

  return Response.json({ success: true, reportUrl });
}
```

## Error Handling

All functions return `{ success: boolean, error?: string, ... }`

```typescript
const result = await analyzeWebsite(url);

if (!result.success) {
  console.error(result.error);
  return;
}

// Safe to use result data
```

## Tech Categories

15 categories in `CategorizedTechStack`:
- `cms` - Content Management Systems
- `analytics` - Analytics tools
- `marketing` - Marketing automation, ads, tag managers
- `ecommerce` - E-commerce platforms
- `hosting` - Hosting, PaaS, IaaS
- `javascript` - JS frameworks & libraries
- `css` - CSS frameworks & fonts
- `programming` - Programming languages
- `databases` - Databases
- `crm` - CRM systems
- `email` - Email services
- `payment` - Payment processors
- `seo` - SEO tools
- `cdn` - CDN services
- `other` - Uncategorized

## Report Sections

Generated reports include:
1. Executive Summary
2. Current Tech Stack Analysis
3. Gap Analysis
4. Strategic Recommendations
5. 90-Day Implementation Roadmap
6. Next Steps

## Performance

- Wappalyzer: 10-30s
- AI: 5-15s
- Email: 1-2s
- Total: ~20-50s per report

## Cost

- ~$0.06 per report (Claude AI)
- Wappalyzer: $0 (self-hosted)
- Email: $0 (free tier)

## Timeouts

- Wappalyzer: 30 seconds
- AI: Default (usually 60s)
- Email: Default (usually 10s)

## HTML Email Template Features

- Responsive design
- Professional styling
- Report preview
- CTA button
- Plain text fallback
- Email tracking tags

## Testing Checklist

- [ ] Set environment variables
- [ ] Test Wappalyzer with real website
- [ ] Test AI report generation
- [ ] Test email delivery
- [ ] Test admin notification
- [ ] Test error handling
- [ ] Test with invalid inputs
- [ ] Test timeout behavior

## Common Issues

**Wappalyzer timeout**: Website too slow or blocked
**AI error**: Invalid API key or rate limit
**Email error**: Invalid domain or API key
**CORS issues**: Wappalyzer needs CORS headers

## Support

Full docs: `/src/lib/services/README.md`
Examples: `/src/lib/services/INTEGRATION_EXAMPLE.md`
