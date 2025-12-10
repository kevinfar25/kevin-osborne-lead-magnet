export interface QuizOption {
  label: string;
  value: string;
  description?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  category?: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'business_type',
    question: 'What type of business do you run?',
    category: 'business_profile',
    options: [
      {
        label: 'E-commerce',
        value: 'ecommerce',
        description: 'Selling products online',
      },
      {
        label: 'SaaS',
        value: 'saas',
        description: 'Software as a Service',
      },
      {
        label: 'Agency',
        value: 'agency',
        description: 'Service-based business',
      },
      {
        label: 'Local Business',
        value: 'local',
        description: 'Brick-and-mortar or local services',
      },
      {
        label: 'Content/Media',
        value: 'content',
        description: 'Publishing, blogging, or media',
      },
    ],
  },
  {
    id: 'business_stage',
    question: 'What stage is your business in?',
    category: 'business_profile',
    options: [
      {
        label: 'Just Starting',
        value: 'starting',
        description: 'Pre-launch or recently launched',
      },
      {
        label: 'Established',
        value: 'established',
        description: 'Proven business model, steady revenue',
      },
      {
        label: 'Scaling',
        value: 'scaling',
        description: 'Rapid growth phase',
      },
      {
        label: 'Enterprise',
        value: 'enterprise',
        description: 'Large organization with complex needs',
      },
    ],
  },
  {
    id: 'team_size',
    question: 'How large is your team?',
    category: 'business_profile',
    options: [
      {
        label: 'Solo',
        value: 'solo',
        description: 'Just me',
      },
      {
        label: '2-5 people',
        value: 'small',
        description: 'Small team',
      },
      {
        label: '6-20 people',
        value: 'medium',
        description: 'Growing team',
      },
      {
        label: '20+ people',
        value: 'large',
        description: 'Large team',
      },
    ],
  },
  {
    id: 'primary_goal',
    question: 'What is your primary marketing goal?',
    category: 'goals',
    options: [
      {
        label: 'Generate More Leads',
        value: 'leads',
        description: 'Attract potential customers',
      },
      {
        label: 'Increase Sales',
        value: 'sales',
        description: 'Convert more prospects to customers',
      },
      {
        label: 'Boost Engagement',
        value: 'engagement',
        description: 'Build stronger relationships with audience',
      },
      {
        label: 'Improve Efficiency',
        value: 'efficiency',
        description: 'Automate and streamline processes',
      },
      {
        label: 'Build Brand Awareness',
        value: 'awareness',
        description: 'Increase visibility and recognition',
      },
    ],
  },
  {
    id: 'biggest_challenge',
    question: 'What is your biggest marketing challenge?',
    category: 'challenges',
    options: [
      {
        label: 'Generating Traffic',
        value: 'traffic',
        description: 'Getting visitors to my website',
      },
      {
        label: 'Converting Visitors',
        value: 'conversion',
        description: 'Turning visitors into leads or customers',
      },
      {
        label: 'Retaining Customers',
        value: 'retention',
        description: 'Keeping customers engaged and loyal',
      },
      {
        label: 'Scaling Operations',
        value: 'scaling',
        description: 'Managing growth and complexity',
      },
      {
        label: 'Measuring ROI',
        value: 'roi',
        description: 'Understanding what\'s working',
      },
    ],
  },
  {
    id: 'marketing_spend',
    question: 'What is your monthly marketing budget?',
    category: 'budget',
    options: [
      {
        label: 'Under $1,000',
        value: 'under_1k',
        description: 'Bootstrap budget',
      },
      {
        label: '$1,000 - $5,000',
        value: '1k_5k',
        description: 'Small business budget',
      },
      {
        label: '$5,000 - $20,000',
        value: '5k_20k',
        description: 'Growing business budget',
      },
      {
        label: '$20,000+',
        value: 'over_20k',
        description: 'Enterprise budget',
      },
    ],
  },
  {
    id: 'improvement_focus',
    question: 'What area are you most interested in improving?',
    category: 'focus',
    options: [
      {
        label: 'Email Marketing',
        value: 'email',
        description: 'Newsletters, campaigns, automation',
      },
      {
        label: 'Social Media',
        value: 'social',
        description: 'Presence, engagement, management',
      },
      {
        label: 'Paid Advertising',
        value: 'ads',
        description: 'PPC, display, social ads',
      },
      {
        label: 'Content Marketing',
        value: 'content',
        description: 'Blog, SEO, content strategy',
      },
      {
        label: 'Analytics & Tracking',
        value: 'analytics',
        description: 'Data, insights, reporting',
      },
    ],
  },
];
