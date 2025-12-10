/**
 * Wappalyzer API Client
 * Analyzes websites to detect technologies used
 */

export interface Technology {
  name: string;
  slug?: string;
  categories: Array<{
    id: number;
    slug: string;
    name: string;
  }>;
  confidence?: number;
  version?: string;
  icon?: string;
  website?: string;
  cpe?: string;
}

export interface WappalyzerResponse {
  urls: {
    [url: string]: {
      status: number;
    };
  };
  technologies: Technology[];
}

export interface CategorizedTechStack {
  cms: Technology[];
  analytics: Technology[];
  marketing: Technology[];
  ecommerce: Technology[];
  hosting: Technology[];
  javascript: Technology[];
  css: Technology[];
  programming: Technology[];
  databases: Technology[];
  crm: Technology[];
  email: Technology[];
  payment: Technology[];
  seo: Technology[];
  cdn: Technology[];
  other: Technology[];
}

export interface AnalyzeWebsiteResult {
  success: boolean;
  technologies: Technology[];
  categorized: CategorizedTechStack;
  error?: string;
}

const CATEGORY_MAPPING: Record<string, keyof CategorizedTechStack> = {
  'cms': 'cms',
  'analytics': 'analytics',
  'marketing-automation': 'marketing',
  'advertising': 'marketing',
  'tag-managers': 'marketing',
  'ecommerce': 'ecommerce',
  'hosting': 'hosting',
  'paas': 'hosting',
  'iaas': 'hosting',
  'javascript-frameworks': 'javascript',
  'javascript-libraries': 'javascript',
  'ui-frameworks': 'javascript',
  'font-scripts': 'css',
  'css-frameworks': 'css',
  'programming-languages': 'programming',
  'databases': 'databases',
  'crm': 'crm',
  'email': 'email',
  'transactional-email': 'email',
  'payment-processors': 'payment',
  'seo': 'seo',
  'cdn': 'cdn',
};

/**
 * Transform raw Wappalyzer data into categorized tech stack
 */
export function transformTechStack(technologies: Technology[]): CategorizedTechStack {
  const categorized: CategorizedTechStack = {
    cms: [],
    analytics: [],
    marketing: [],
    ecommerce: [],
    hosting: [],
    javascript: [],
    css: [],
    programming: [],
    databases: [],
    crm: [],
    email: [],
    payment: [],
    seo: [],
    cdn: [],
    other: [],
  };

  technologies.forEach((tech) => {
    let categorizedTech = false;

    tech.categories.forEach((category) => {
      const mappedCategory = CATEGORY_MAPPING[category.slug];
      if (mappedCategory) {
        categorized[mappedCategory].push(tech);
        categorizedTech = true;
      }
    });

    // If no category matched, add to "other"
    if (!categorizedTech) {
      categorized.other.push(tech);
    }
  });

  return categorized;
}

/**
 * Analyze a website using the self-hosted Wappalyzer API
 * Uses /extract endpoint (no API key needed for self-hosted)
 */
export async function analyzeWebsite(url: string): Promise<AnalyzeWebsiteResult> {
  const apiUrl = process.env.WAPPALYZER_API_URL;

  if (!apiUrl) {
    return {
      success: false,
      technologies: [],
      categorized: transformTechStack([]),
      error: 'WAPPALYZER_API_URL is not configured',
    };
  }

  try {
    // Ensure URL has protocol
    const normalizedUrl = url.startsWith('http') ? url : `https://${url}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout for slow sites

    // Self-hosted Wappalyzer uses /extract endpoint
    const response = await fetch(`${apiUrl}/extract`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url: normalizedUrl }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      throw new Error(`Wappalyzer API error (${response.status}): ${errorText}`);
    }

    const data: WappalyzerResponse = await response.json();

    // Check if analysis was successful
    const urlStatus = data.urls?.[normalizedUrl]?.status;
    if (urlStatus && urlStatus >= 400) {
      throw new Error(`Website returned status ${urlStatus}`);
    }

    const technologies = data.technologies || [];
    const categorized = transformTechStack(technologies);

    return {
      success: true,
      technologies,
      categorized,
    };
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        return {
          success: false,
          technologies: [],
          categorized: transformTechStack([]),
          error: 'Request timeout after 60 seconds',
        };
      }
      return {
        success: false,
        technologies: [],
        categorized: transformTechStack([]),
        error: error.message,
      };
    }

    return {
      success: false,
      technologies: [],
      categorized: transformTechStack([]),
      error: 'Unknown error occurred',
    };
  }
}
