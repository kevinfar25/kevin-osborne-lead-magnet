import type { BusinessIdea } from '@/types/reviews';

/**
 * Mock business ideas data for entrepreneurship content
 */
export const businessIdeas: BusinessIdea[] = [
  {
    id: 'dropshipping-store',
    title: 'Dropshipping Store',
    slug: 'dropshipping-store',
    description:
      'Start an e-commerce business without holding inventory. Partner with suppliers who ship products directly to customers. Focus on marketing and customer acquisition while suppliers handle fulfillment.',
    difficulty: 'medium',
    startupCost: 'low',
    profitPotential: 'medium',
    category: 'online',
  },
  {
    id: 'local-coffee-shop',
    title: 'Local Coffee Shop',
    slug: 'local-coffee-shop',
    description:
      'Open a neighborhood coffee shop that serves as a community gathering place. Offer specialty drinks, pastries, and a cozy atmosphere. Build loyal customers through quality products and exceptional service.',
    difficulty: 'hard',
    startupCost: 'high',
    profitPotential: 'medium',
    category: 'brick-and-mortar',
  },
  {
    id: 'digital-marketing-agency',
    title: 'Digital Marketing Agency',
    slug: 'digital-marketing-agency',
    description:
      'Help businesses grow their online presence through SEO, social media management, paid advertising, and content marketing. Scale by building a team of specialists and developing repeatable processes.',
    difficulty: 'medium',
    startupCost: 'low',
    profitPotential: 'high',
    category: 'online',
  },
  {
    id: 'freelance-consulting',
    title: 'Freelance Consulting',
    slug: 'freelance-consulting',
    description:
      'Leverage your expertise to advise businesses on strategy, operations, or technology. Work with multiple clients, set your own rates, and enjoy the flexibility of being your own boss.',
    difficulty: 'easy',
    startupCost: 'low',
    profitPotential: 'high',
    category: 'side-hustle',
  },
  {
    id: 'mobile-car-detailing',
    title: 'Mobile Car Detailing',
    slug: 'mobile-car-detailing',
    description:
      'Bring professional car detailing services directly to customers at their home or office. Offer interior cleaning, exterior washing, waxing, and paint correction. Build recurring revenue with subscription packages.',
    difficulty: 'easy',
    startupCost: 'medium',
    profitPotential: 'medium',
    category: 'side-hustle',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    slug: 'content-creation',
    description:
      'Build an audience through YouTube, TikTok, podcasting, or blogging. Monetize through advertising, sponsorships, merchandise, and digital products. Requires consistency and patience to build momentum.',
    difficulty: 'medium',
    startupCost: 'low',
    profitPotential: 'high',
    category: 'online',
  },
];
