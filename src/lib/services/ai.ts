/**
 * Claude Agent SDK - Report Generation Service
 * Uses authenticated Claude Agent SDK for AI report generation
 */

import { query, type SDKResultMessage } from '@anthropic-ai/claude-agent-sdk';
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

Generate the complete HTML report now:`;
}

/**
 * Generate a personalized marketing tech stack report using Claude Agent SDK
 */
export async function generateReport(input: GenerateReportInput): Promise<GenerateReportResult> {
  try {
    const prompt = buildPrompt(input);

    // Use Claude Agent SDK's query function
    // The SDK uses ANTHROPIC_API_KEY from environment
    const generator = query({
      prompt,
      options: {
        maxTurns: 1,
        allowedTools: [], // No tools needed, just text generation
        permissionMode: 'bypassPermissions',
        allowDangerouslySkipPermissions: true,
      },
    });

    // Iterate through the generator to get the result
    let resultMessage: SDKResultMessage | null = null;

    for await (const message of generator) {
      if (message.type === 'result') {
        resultMessage = message as SDKResultMessage;
        break;
      }
    }

    if (!resultMessage) {
      throw new Error('No result received from Claude');
    }

    // Check if it was a success
    if (resultMessage.subtype !== 'success') {
      const errorMsg = 'errors' in resultMessage
        ? resultMessage.errors.join(', ')
        : 'Unknown error';
      throw new Error(`Report generation failed: ${errorMsg}`);
    }

    const reportContent = resultMessage.result;

    if (!reportContent) {
      throw new Error('No content generated by Claude');
    }

    return {
      success: true,
      report: reportContent,
    };
  } catch (error) {
    console.error('Claude Agent SDK error:', error);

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
