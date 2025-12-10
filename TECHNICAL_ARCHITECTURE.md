# Technical Architecture - Lead Magnet Tool

## System Overview

**High-Level Flow:**
```
User → Quiz Page (Next.js) → Form Submission → API Route →
→ Wappalyzer Analysis (Coolify) → AI Report Generation (Claude) →
→ Email Delivery (Resend) → User Receives Report
```

## Tech Stack

| Component | Technology | Deployment |
|-----------|------------|------------|
| Frontend | Next.js 14 (App Router) | Vercel |
| Database | PostgreSQL (Prisma ORM) | Vercel Postgres / Supabase |
| Tech Detection | hunter-io/wappalyzer-api | Coolify (Docker) |
| AI | Claude API (Sonnet 3.5) | Anthropic |
| Email | Resend | SaaS |

---

## 1. Project Structure

```
/app
  /layout.tsx                 # Root layout with analytics
  /page.tsx                   # Landing/quiz page
  /api
    /leads
      /route.ts               # POST /api/leads - Create lead & start analysis
      /[id]
        /status
          /route.ts           # GET /api/leads/[id]/status - Check progress
    /analyze
      /route.ts               # POST /api/analyze - Trigger tech detection
  /report
    /[id]
      /page.tsx               # Web-viewable report
  /thank-you
    /page.tsx                 # Post-submission page
/components
  /quiz
    /QuizFlow.tsx             # Main quiz orchestrator
    /QuizQuestion.tsx         # Individual question component
    /QuizProgress.tsx         # Progress indicator
  /forms
    /LeadCaptureForm.tsx      # Email + URL form
  /ui
    /LoadingState.tsx         # Analysis loading animation
    /Button.tsx
    /Card.tsx
/lib
  /db
    /client.ts                # Database client (Prisma)
    /queries.ts               # Database query functions
  /services
    /wappalyzer.ts            # Wappalyzer API client
    /ai.ts                    # Claude API client
    /email.ts                 # Resend client
  /utils
    /validation.ts            # Zod schemas
/types
  /index.ts                   # TypeScript types
/config
  /quiz-questions.ts          # Quiz configuration
```

---

## 2. Database Schema (Prisma)

```prisma
// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Lead {
  id            String   @id @default(cuid())
  email         String   @db.VarChar(255)
  website       String   @db.VarChar(500)

  // Quiz data
  quizAnswers   Json

  // Analysis results
  techStack     Json?
  report        String?  @db.Text

  // Status tracking
  status        LeadStatus @default(PENDING)

  // Timestamps
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  analyzedAt    DateTime?
  completedAt   DateTime?
  emailSentAt   DateTime?

  // Analytics
  ipAddress     String?  @db.VarChar(45)
  userAgent     String?  @db.Text
  referrer      String?  @db.VarChar(500)

  // Relations
  interactions  LeadInteraction[]

  @@index([email])
  @@index([status])
  @@index([createdAt])
  @@map("leads")
}

enum LeadStatus {
  PENDING
  ANALYZING
  GENERATING_REPORT
  COMPLETED
  FAILED
}

model LeadInteraction {
  id          String   @id @default(cuid())
  leadId      String
  lead        Lead     @relation(fields: [leadId], references: [id], onDelete: Cascade)

  type        InteractionType
  data        Json?

  createdAt   DateTime @default(now())

  @@index([leadId])
  @@map("lead_interactions")
}

enum InteractionType {
  REPORT_VIEWED
  REPORT_DOWNLOADED
  EMAIL_OPENED
  EMAIL_CLICKED
  CTA_CLICKED
}
```

---

## 3. Core Components

### 3.1 Quiz Flow Component

```typescript
// /app/components/quiz/QuizFlow.tsx
'use client'

import { useState } from 'react'
import { QuizQuestion } from './QuizQuestion'
import { LeadCaptureForm } from '../forms/LeadCaptureForm'
import { LoadingState } from '../ui/LoadingState'
import { quizQuestions } from '@/config/quiz-questions'

type QuizState = 'questions' | 'capture' | 'processing' | 'complete'

export function QuizFlow() {
  const [state, setState] = useState<QuizState>('questions')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, any>>({})
  const [leadId, setLeadId] = useState<string | null>(null)

  const handleAnswer = (questionId: string, answer: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }))

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      setState('capture')
    }
  }

  const handleSubmit = async (data: { email: string; website: string }) => {
    setState('processing')

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          website: data.website,
          quizAnswers: answers
        })
      })

      const result = await response.json()
      setLeadId(result.leadId)

      // Poll for completion
      await pollAnalysisStatus(result.leadId)

      setState('complete')
      window.location.href = `/thank-you?leadId=${result.leadId}`
    } catch (error) {
      console.error('Submission failed:', error)
    }
  }

  const pollAnalysisStatus = async (id: string) => {
    const maxAttempts = 60 // 2 minutes max
    let attempts = 0

    while (attempts < maxAttempts) {
      const response = await fetch(`/api/leads/${id}/status`)
      const { status } = await response.json()

      if (status === 'completed' || status === 'failed') break

      await new Promise(resolve => setTimeout(resolve, 2000))
      attempts++
    }
  }

  return (
    <div className="quiz-container">
      {state === 'questions' && (
        <QuizQuestion
          question={quizQuestions[currentQuestion]}
          onAnswer={handleAnswer}
          progress={(currentQuestion / quizQuestions.length) * 100}
        />
      )}
      {state === 'capture' && <LeadCaptureForm onSubmit={handleSubmit} />}
      {state === 'processing' && (
        <LoadingState
          message="Analyzing your website's technology stack..."
          submessage="This usually takes 30-60 seconds"
        />
      )}
    </div>
  )
}
```

### 3.2 Validation Schemas

```typescript
// /app/lib/utils/validation.ts
import { z } from 'zod'

export const leadCaptureSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  website: z.string()
    .url('Please enter a valid URL')
    .refine(
      (url) => {
        const parsed = new URL(url)
        return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      },
      'URL must start with http:// or https://'
    )
})

export const quizAnswerSchema = z.record(z.string(), z.any())

export const leadSubmissionSchema = z.object({
  email: z.string().email(),
  website: z.string().url(),
  quizAnswers: quizAnswerSchema
})
```

---

## 4. API Routes

### 4.1 Lead Creation Endpoint

```typescript
// /app/api/leads/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { leadSubmissionSchema } from '@/lib/utils/validation'
import { createLead, updateLead } from '@/lib/db/queries'
import { analyzeWebsite } from '@/lib/services/wappalyzer'
import { generateReport } from '@/lib/services/ai'
import { sendReportEmail } from '@/lib/services/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validated = leadSubmissionSchema.parse(body)

    // 1. Create lead in database
    const lead = await createLead({
      email: validated.email,
      website: validated.website,
      quizAnswers: validated.quizAnswers,
      status: 'analyzing'
    })

    // 2. Trigger async processing (don't await)
    processLeadAsync(lead.id, validated)

    return NextResponse.json({
      leadId: lead.id,
      status: 'processing'
    })

  } catch (error) {
    console.error('Lead creation failed:', error)
    return NextResponse.json(
      { error: 'Failed to process submission' },
      { status: 500 }
    )
  }
}

async function processLeadAsync(
  leadId: string,
  data: { email: string; website: string; quizAnswers: Record<string, any> }
) {
  try {
    // 3. Call Wappalyzer API
    const techStack = await analyzeWebsite(data.website)

    // 4. Generate AI report
    const report = await generateReport({
      website: data.website,
      quizAnswers: data.quizAnswers,
      techStack: techStack
    })

    // 5. Save report to database
    await updateLead(leadId, {
      status: 'completed',
      techStack: techStack,
      report: report
    })

    // 6. Send email
    await sendReportEmail({
      to: data.email,
      report: report,
      reportUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/report/${leadId}`
    })

  } catch (error) {
    console.error('Processing failed:', error)
    await updateLead(leadId, { status: 'failed' })
  }
}
```

---

## 5. Service Integrations

### 5.1 Wappalyzer Client

```typescript
// /app/lib/services/wappalyzer.ts
interface WappalyzerResponse {
  technologies: Array<{
    name: string
    categories: Array<{ name: string; id: number }>
    versions: string[]
  }>
  url: string
}

export async function analyzeWebsite(url: string): Promise<WappalyzerResponse> {
  const wappalyzerUrl = process.env.WAPPALYZER_API_URL

  const response = await fetch(`${wappalyzerUrl}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.WAPPALYZER_API_KEY}`
    },
    body: JSON.stringify({ url }),
    signal: AbortSignal.timeout(30000)
  })

  if (!response.ok) {
    throw new Error(`Wappalyzer API error: ${response.status}`)
  }

  return response.json()
}

export function transformTechStack(data: WappalyzerResponse) {
  return {
    cms: data.technologies.filter(t =>
      t.categories.some(c => c.name === 'CMS')
    ),
    analytics: data.technologies.filter(t =>
      t.categories.some(c => c.name === 'Analytics')
    ),
    marketing: data.technologies.filter(t =>
      t.categories.some(c => c.name === 'Marketing Automation')
    ),
    ecommerce: data.technologies.filter(t =>
      t.categories.some(c => c.name === 'Ecommerce')
    ),
    all: data.technologies
  }
}
```

### 5.2 AI Report Generation

```typescript
// /app/lib/services/ai.ts
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
})

interface ReportInput {
  website: string
  quizAnswers: Record<string, any>
  techStack: any
}

export async function generateReport(input: ReportInput): Promise<string> {
  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    temperature: 0.7,
    messages: [{
      role: 'user',
      content: buildPrompt(input)
    }]
  })

  return message.content[0].type === 'text' ? message.content[0].text : ''
}

function buildPrompt(input: ReportInput): string {
  const { website, quizAnswers, techStack } = input

  return `You are a marketing technology consultant analyzing a business's website.

Website: ${website}

Business Profile (from quiz):
${Object.entries(quizAnswers).map(([q, a]) => `- ${q}: ${a}`).join('\n')}

Detected Technology Stack:
${JSON.stringify(techStack, null, 2)}

Generate a personalized report with:

1. EXECUTIVE SUMMARY (2-3 sentences)
2. CURRENT TECH STACK ANALYSIS
3. PERSONALIZED RECOMMENDATIONS (3-5 tools with affiliate potential)
4. IMPLEMENTATION ROADMAP (30/60/90 day)
5. NEXT STEPS

Format in clean HTML. Be actionable and specific.`
}
```

### 5.3 Email Service

```typescript
// /app/lib/services/email.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendReportEmail({ to, report, reportUrl }) {
  return await resend.emails.send({
    from: 'Your Brand <reports@yourdomain.com>',
    to: [to],
    subject: 'Your Personalized Marketing Technology Report',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h1>Your Report is Ready!</h1>
        <p>We've analyzed your website and created personalized recommendations.</p>
        <a href="${reportUrl}" style="background: #0066cc; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
          View Full Report
        </a>
        <hr style="margin: 30px 0;">
        ${report}
      </div>
    `
  })
}
```

---

## 6. Coolify Deployment (Wappalyzer)

### Docker Compose

```yaml
version: '3.8'

services:
  wappalyzer-api:
    image: ghcr.io/hunter-io/wappalyzer-api:3.6
    container_name: wappalyzer-api
    restart: unless-stopped
    ports:
      - "3001:3000"
    environment:
      - NODE_ENV=production
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
```

### Coolify Setup Steps

1. Create new service → Select "Docker Compose"
2. Paste docker-compose.yml
3. Configure domain (e.g., `wappalyzer.yourdomain.com`)
4. Enable SSL via Let's Encrypt
5. Deploy

---

## 7. Environment Variables

```env
# .env.local

# Database
DATABASE_URL="postgresql://user:password@host:5432/leadmagnet"

# Wappalyzer (self-hosted on Coolify)
WAPPALYZER_API_URL="https://wappalyzer.yourdomain.com"
WAPPALYZER_API_KEY="your-secure-key"

# AI
ANTHROPIC_API_KEY="sk-ant-..."

# Email
RESEND_API_KEY="re_..."

# App
NEXT_PUBLIC_BASE_URL="https://yourdomain.com"
```

---

## 8. Cost Estimation

### Per-Lead Costs

| Service | Cost | Notes |
|---------|------|-------|
| Wappalyzer | $0.00 | Self-hosted |
| Claude API | ~$0.02 | Sonnet, ~4K tokens |
| Resend | $0.001 | Free tier: 3K/month |
| **Total** | **~$0.02** | Per lead |

### Monthly Infrastructure

| Service | Cost |
|---------|------|
| Vercel Pro | $20 |
| Vercel Postgres | $20 |
| Coolify VPS (2GB) | $10-20 |
| **Total** | **~$50-60/month** |

### Break-even Analysis

At $0.02 per lead + $60/month fixed:
- 1,000 leads/month = $0.08/lead
- 5,000 leads/month = $0.03/lead
- 10,000 leads/month = $0.026/lead

---

## 9. Implementation Phases

### Phase 1: MVP (Week 1-2)
- [ ] Next.js project setup
- [ ] Quiz interface (5-6 questions)
- [ ] Database schema + Prisma
- [ ] Core API routes
- [ ] Wappalyzer deployment on Coolify
- [ ] Basic AI report generation
- [ ] Email delivery

### Phase 2: Polish (Week 3)
- [ ] Loading animations
- [ ] Error handling
- [ ] Web report view
- [ ] Basic analytics

### Phase 3: Optimization (Week 4)
- [ ] Caching layer
- [ ] Rate limiting
- [ ] A/B testing setup
- [ ] Monitoring (Sentry)

---

## 10. Security Checklist

- [ ] Rate limiting (5 submissions/hour/IP)
- [ ] Input validation (Zod)
- [ ] URL sanitization
- [ ] API key rotation
- [ ] GDPR compliance (privacy policy, data deletion)
- [ ] Email authentication (SPF, DKIM, DMARC)
