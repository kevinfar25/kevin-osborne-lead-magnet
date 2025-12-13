/**
 * Wappalyzer API Client
 * Analyzes websites to detect technologies used
 * Compatible with Hunter.io's wappalyzer-api Docker image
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

// Hunter.io API response format
interface HunterApplication {
  name: string;
  confidence: string;
  version: string | null;
  icon: string;
  website: string;
  cpe: string | null;
  categories: Array<Record<string, string>>;
}

interface HunterWappalyzerResponse {
  urls: {
    [url: string]: {
      status: number;
      statusAfterRedirects?: number;
      urlAfterRedirects?: string;
    };
  };
  applications: HunterApplication[];
  meta?: {
    language?: string;
  };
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

// Map category IDs to our internal slugs
const CATEGORY_ID_MAPPING: Record<number, { slug: string; name: string }> = {
  1: { slug: 'cms', name: 'CMS' },
  2: { slug: 'message-boards', name: 'Message boards' },
  3: { slug: 'databases', name: 'Databases' },
  4: { slug: 'documentation', name: 'Documentation' },
  5: { slug: 'widgets', name: 'Widgets' },
  6: { slug: 'ecommerce', name: 'Ecommerce' },
  7: { slug: 'photo-galleries', name: 'Photo galleries' },
  8: { slug: 'wikis', name: 'Wikis' },
  9: { slug: 'hosting', name: 'Hosting panels' },
  10: { slug: 'analytics', name: 'Analytics' },
  11: { slug: 'blogs', name: 'Blogs' },
  12: { slug: 'javascript-frameworks', name: 'JavaScript frameworks' },
  13: { slug: 'issue-trackers', name: 'Issue trackers' },
  14: { slug: 'video-players', name: 'Video players' },
  15: { slug: 'comment-systems', name: 'Comment systems' },
  16: { slug: 'security', name: 'Security' },
  17: { slug: 'font-scripts', name: 'Font scripts' },
  18: { slug: 'web-frameworks', name: 'Web frameworks' },
  19: { slug: 'miscellaneous', name: 'Miscellaneous' },
  20: { slug: 'editors', name: 'Editors' },
  21: { slug: 'lms', name: 'LMS' },
  22: { slug: 'web-servers', name: 'Web servers' },
  23: { slug: 'caching', name: 'Caching' },
  24: { slug: 'rich-text-editors', name: 'Rich text editors' },
  25: { slug: 'javascript-graphics', name: 'JavaScript graphics' },
  26: { slug: 'mobile-frameworks', name: 'Mobile frameworks' },
  27: { slug: 'programming-languages', name: 'Programming languages' },
  28: { slug: 'operating-systems', name: 'Operating systems' },
  29: { slug: 'search-engines', name: 'Search engines' },
  30: { slug: 'webmail', name: 'Webmail' },
  31: { slug: 'cdn', name: 'CDN' },
  32: { slug: 'marketing-automation', name: 'Marketing automation' },
  33: { slug: 'web-server-extensions', name: 'Web server extensions' },
  34: { slug: 'databases', name: 'Databases' },
  35: { slug: 'maps', name: 'Maps' },
  36: { slug: 'advertising', name: 'Advertising' },
  37: { slug: 'network-devices', name: 'Network devices' },
  38: { slug: 'media-servers', name: 'Media servers' },
  39: { slug: 'webcams', name: 'Webcams' },
  41: { slug: 'payment-processors', name: 'Payment processors' },
  42: { slug: 'tag-managers', name: 'Tag managers' },
  44: { slug: 'ci', name: 'CI' },
  45: { slug: 'control-systems', name: 'Control systems' },
  46: { slug: 'remote-access', name: 'Remote access' },
  47: { slug: 'dev-tools', name: 'Dev tools' },
  48: { slug: 'network-storage', name: 'Network storage' },
  49: { slug: 'feed-readers', name: 'Feed readers' },
  50: { slug: 'document-management', name: 'Document management' },
  51: { slug: 'calendars', name: 'Calendars' },
  52: { slug: 'live-chat', name: 'Live chat' },
  53: { slug: 'crm', name: 'CRM' },
  54: { slug: 'seo', name: 'SEO' },
  55: { slug: 'accounting', name: 'Accounting' },
  56: { slug: 'cryptominers', name: 'Cryptominers' },
  57: { slug: 'static-site-generator', name: 'Static site generator' },
  58: { slug: 'user-onboarding', name: 'User onboarding' },
  59: { slug: 'javascript-libraries', name: 'JavaScript libraries' },
  60: { slug: 'containers', name: 'Containers' },
  61: { slug: 'saas', name: 'SaaS' },
  62: { slug: 'paas', name: 'PaaS' },
  63: { slug: 'iaas', name: 'IaaS' },
  64: { slug: 'reverse-proxies', name: 'Reverse proxies' },
  65: { slug: 'load-balancers', name: 'Load balancers' },
  66: { slug: 'ui-frameworks', name: 'UI frameworks' },
  67: { slug: 'cookie-compliance', name: 'Cookie compliance' },
  68: { slug: 'accessibility', name: 'Accessibility' },
  69: { slug: 'buy-now-pay-later', name: 'Buy now pay later' },
  70: { slug: 'performance', name: 'Performance' },
  71: { slug: 'reservations-bookings', name: 'Reservations & bookings' },
  72: { slug: 'loyalty-rewards', name: 'Loyalty & rewards' },
  73: { slug: 'feature-management', name: 'Feature management' },
  74: { slug: 'segmentation', name: 'Segmentation' },
  75: { slug: 'css-frameworks', name: 'CSS frameworks' },
  76: { slug: 'a-b-testing', name: 'A/B testing' },
  77: { slug: 'email', name: 'Email' },
  78: { slug: 'personalization', name: 'Personalization' },
  79: { slug: 'retargeting', name: 'Retargeting' },
  80: { slug: 'rum', name: 'RUM' },
  81: { slug: 'geolocation', name: 'Geolocation' },
  82: { slug: 'reviews', name: 'Reviews' },
  83: { slug: 'ticket-booking', name: 'Ticket booking' },
  84: { slug: 'surveys', name: 'Surveys' },
  85: { slug: 'ecommerce-frontends', name: 'Ecommerce frontends' },
  86: { slug: 'domain-parking', name: 'Domain parking' },
  87: { slug: 'transactional-email', name: 'Transactional email' },
  88: { slug: 'recruitment-staffing', name: 'Recruitment & staffing' },
  89: { slug: 'headless-cms', name: 'Headless CMS' },
  90: { slug: 'page-builders', name: 'Page builders' },
  91: { slug: 'product-recommendations', name: 'Product recommendations' },
  92: { slug: 'cross-border-ecommerce', name: 'Cross border ecommerce' },
  93: { slug: 'shop-comparison', name: 'Shop comparison' },
  94: { slug: 'customer-data-platform', name: 'Customer data platform' },
  95: { slug: 'cart-abandonment', name: 'Cart abandonment' },
  96: { slug: 'shipping-carriers', name: 'Shipping carriers' },
  97: { slug: 'appointment-scheduling', name: 'Appointment scheduling' },
  98: { slug: 'fulfillment', name: 'Fulfillment' },
  99: { slug: 'returns', name: 'Returns' },
  100: { slug: 'browser-fingerprinting', name: 'Browser fingerprinting' },
  101: { slug: 'form-builders', name: 'Form builders' },
  102: { slug: 'affiliate-programs', name: 'Affiliate programs' },
  103: { slug: 'referral-marketing', name: 'Referral marketing' },
  104: { slug: 'digital-asset-management', name: 'Digital asset management' },
  105: { slug: 'content-curation', name: 'Content curation' },
  106: { slug: 'dmp', name: 'DMP' },
  107: { slug: 'session-recording', name: 'Session recording' },
};

// Map category slugs to our categorized stack keys
const CATEGORY_SLUG_MAPPING: Record<string, keyof CategorizedTechStack> = {
  'cms': 'cms',
  'headless-cms': 'cms',
  'analytics': 'analytics',
  'marketing-automation': 'marketing',
  'advertising': 'marketing',
  'tag-managers': 'marketing',
  'retargeting': 'marketing',
  'personalization': 'marketing',
  'ecommerce': 'ecommerce',
  'ecommerce-frontends': 'ecommerce',
  'hosting': 'hosting',
  'paas': 'hosting',
  'iaas': 'hosting',
  'web-servers': 'hosting',
  'javascript-frameworks': 'javascript',
  'javascript-libraries': 'javascript',
  'ui-frameworks': 'javascript',
  'font-scripts': 'css',
  'css-frameworks': 'css',
  'programming-languages': 'programming',
  'web-frameworks': 'programming',
  'databases': 'databases',
  'crm': 'crm',
  'email': 'email',
  'transactional-email': 'email',
  'payment-processors': 'payment',
  'buy-now-pay-later': 'payment',
  'seo': 'seo',
  'cdn': 'cdn',
};

/**
 * Transform Hunter.io API response to our Technology format
 */
function transformHunterApplication(app: HunterApplication): Technology {
  const categories = app.categories.flatMap((cat) => {
    return Object.entries(cat).map(([id, name]) => {
      const categoryId = parseInt(id, 10);
      const mapped = CATEGORY_ID_MAPPING[categoryId];
      return {
        id: categoryId,
        slug: mapped?.slug || name.toLowerCase().replace(/\s+/g, '-'),
        name: mapped?.name || name,
      };
    });
  });

  return {
    name: app.name,
    slug: app.name.toLowerCase().replace(/\s+/g, '-'),
    categories,
    confidence: parseInt(app.confidence, 10),
    version: app.version || undefined,
    icon: app.icon,
    website: app.website,
    cpe: app.cpe || undefined,
  };
}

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
      const mappedCategory = CATEGORY_SLUG_MAPPING[category.slug];
      if (mappedCategory && !categorized[mappedCategory].find(t => t.name === tech.name)) {
        categorized[mappedCategory].push(tech);
        categorizedTech = true;
      }
    });

    // If no category matched, add to "other"
    if (!categorizedTech && !categorized.other.find(t => t.name === tech.name)) {
      categorized.other.push(tech);
    }
  });

  return categorized;
}

/**
 * Analyze a website using the self-hosted Wappalyzer API (Hunter.io version)
 * Uses GET /extract?url=... endpoint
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
    const timeoutId = setTimeout(() => controller.abort(), 90000); // 90s timeout for slow sites

    // Hunter.io Wappalyzer API uses GET with URL query parameter
    const extractUrl = `${apiUrl}/extract?url=${encodeURIComponent(normalizedUrl)}`;

    const response = await fetch(extractUrl, {
      method: 'GET',
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'Unknown error');
      throw new Error(`Wappalyzer API error (${response.status}): ${errorText}`);
    }

    const data: HunterWappalyzerResponse = await response.json();

    // Check if analysis was successful by looking at URL status
    const urlKeys = Object.keys(data.urls || {});
    if (urlKeys.length > 0) {
      const urlData = data.urls[urlKeys[0]];
      const status = urlData.statusAfterRedirects || urlData.status;
      if (status && status >= 400) {
        throw new Error(`Website returned status ${status}`);
      }
    }

    // Transform Hunter.io format to our format
    const technologies = (data.applications || [])
      .filter(app => parseInt(app.confidence, 10) >= 50) // Only include confident detections
      .map(transformHunterApplication);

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
          error: 'Request timeout after 90 seconds',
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
