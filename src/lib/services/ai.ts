/**
 * Anthropic SDK - Report Generation Service
 * Uses the standard Anthropic SDK for AI report generation
 */

import Anthropic from '@anthropic-ai/sdk';
import { CategorizedTechStack, Technology } from './wappalyzer';

export interface QuizAnswers {
  businessType?: string;
  industry?: string;
  teamSize?: string;
  currentChallenges?: string[];
  goals?: string[];
  budget?: string;
  timeline?: string;
  technicalExpertise?: string;
  [key: string]: any;
}

export interface GenerateReportInput {
  website: string;
  quizAnswers: QuizAnswers;
  techStack: CategorizedTechStack;
}

export interface GenerateReportResult {
  success: boolean;
  report?: string;
  error?: string;
}

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Build a detailed prompt for Claude to generate the report
 */
function buildPrompt(input: GenerateReportInput): string {
  const { website, quizAnswers, techStack } = input;

  // Format technologies for the prompt
  const formatTechList = (techs: Technology[]): string => {
    if (techs.length === 0) return 'None detected';
    return techs.map(t => `${t.name}${t.version ? ` (v${t.version})` : ''}`).join(', ');
  };

  const techStackSummary = `
Current Technology Stack for ${website}:
- CMS: ${formatTechList(techStack.cms)}
- Analytics: ${formatTechList(techStack.analytics)}
- Marketing Tools: ${formatTechList(techStack.marketing)}
- E-commerce: ${formatTechList(techStack.ecommerce)}
- Email: ${formatTechList(techStack.email)}
- CRM: ${formatTechList(techStack.crm)}
- Payment Processing: ${formatTechList(techStack.payment)}
- SEO Tools: ${formatTechList(techStack.seo)}
- Hosting/Infrastructure: ${formatTechList(techStack.hosting)}
- JavaScript Frameworks: ${formatTechList(techStack.javascript)}
- Databases: ${formatTechList(techStack.databases)}
${techStack.other.length > 0 ? `- Other Technologies: ${formatTechList(techStack.other)}` : ''}
`.trim();

  const quizSummary = Object.entries(quizAnswers)
    .filter(([_, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => {
      const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      const formattedValue = Array.isArray(value) ? value.join(', ') : value;
      return `- ${formattedKey}: ${formattedValue}`;
    })
    .join('\n');

  return `You are an expert marketing technology consultant. Generate a comprehensive, personalized marketing tech stack report based on the following information:

WEBSITE: ${website}

${techStackSummary}

BUSINESS CONTEXT:
${quizSummary || 'No additional context provided'}

Create a detailed HTML report with the following sections:

1. EXECUTIVE SUMMARY
   - Brief overview of current state
   - Key findings (2-3 bullet points)
   - Primary recommendation

2. CURRENT TECH STACK ANALYSIS
   - Review each technology category detected
   - Highlight strengths and what's working well
   - Note any outdated or redundant tools
   - Identify integration opportunities

3. GAP ANALYSIS
   - Missing critical tools for their business type and goals
   - Underutilized categories
   - Opportunities for better integration
   - Quick wins vs. long-term improvements

4. STRATEGIC RECOMMENDATIONS
   - Top 5-7 specific tool recommendations with:
     * Tool name and category
     * Why it's recommended for their specific situation
     * Expected benefits
     * Implementation complexity (Low/Medium/High)
     * Approximate cost range
   - Prioritize based on their goals, budget, and technical expertise

5. 90-DAY IMPLEMENTATION ROADMAP
   - Month 1: Quick wins and foundation
   - Month 2: Core implementations
   - Month 3: Optimization and integration
   - Include specific milestones and KPIs

6. NEXT STEPS
   - Immediate actions they can take
   - Resources and learning materials
   - When to revisit and reassess
   - Call to action for further consultation

FORMATTING REQUIREMENTS:
- Use semantic HTML with proper headings (h1, h2, h3)
- Use <section> tags for major sections
- Include lists (<ul>, <ol>) where appropriate
- Add <strong> for emphasis on key points
- Use tables for comparing tools or roadmap timeline
- Add CSS classes for styling hooks: 'report-section', 'recommendation-card', 'roadmap-timeline', 'cta-box'
- Make it professional, scannable, and actionable
- Avoid generic advice - be specific to their situation
- Focus on practical, implementable solutions

CRITICAL: Output ONLY the HTML report. Do NOT include any introductory text like "Here's the report" or "I'll generate..." or any closing remarks like "This report provides...". Start directly with the HTML and end with the closing HTML tag. No commentary, no explanations, just the raw HTML report.`;
}

/**
 * Generate a personalized marketing tech stack report using Anthropic SDK
 */
export async function generateReport(input: GenerateReportInput): Promise<GenerateReportResult> {
  try {
    const prompt = buildPrompt(input);

    const message = await anthropic.messages.create({
      model: 'claude-3-5-haiku-20241022',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Extract text content from the response
    const textContent = message.content.find(block => block.type === 'text');

    if (!textContent || textContent.type !== 'text') {
      throw new Error('No text content in response');
    }

    let reportContent = textContent.text;

    if (!reportContent) {
      throw new Error('No content generated by Claude');
    }

    // Strip markdown code fences if present
    reportContent = reportContent
      .replace(/^```html\s*/i, '')
      .replace(/^```\s*/gm, '')
      .replace(/\s*```$/g, '')
      .trim();

    return {
      success: true,
      report: reportContent,
    };
  } catch (error) {
    console.error('Anthropic API error:', error);

    if (error instanceof Error) {
      return {
        success: false,
        error: error.message,
      };
    }

    return {
      success: false,
      error: 'Unknown error occurred while generating report',
    };
  }
}
