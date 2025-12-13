/**
 * TypeScript interfaces for B2B software and financial reviews
 */

// Badge types for highlighting products
export type ReviewBadge = 'editors-choice' | 'best-value' | 'top-rated';

// Software review category types
export type SoftwareCategory =
  | 'crm'
  | 'email'
  | 'project'
  | 'analytics'
  | 'accounting'
  | 'ecommerce';

// Financial review category types
export type FinancialCategory =
  | 'credit-cards'
  | 'loans'
  | 'insurance'
  | 'payment';

// Business idea difficulty levels
export type DifficultyLevel = 'easy' | 'medium' | 'hard';

// Cost/potential levels
export type CostLevel = 'low' | 'medium' | 'high';

// Business idea category types
export type BusinessIdeaCategory =
  | 'online'
  | 'brick-and-mortar'
  | 'franchise'
  | 'side-hustle';

/**
 * Software review interface for B2B software tools
 */
export interface SoftwareReview {
  id: string;
  name: string;
  slug: string;
  logo: string;
  rating: number; // 1-5 scale
  reviewCount: number;
  description: string;
  category: SoftwareCategory;
  pros: string[];
  cons: string[];
  pricing: string;
  affiliateUrl: string;
  badge?: ReviewBadge;
}

/**
 * Financial product review interface
 */
export interface FinancialReview {
  id: string;
  name: string;
  slug: string;
  logo: string;
  rating: number; // 1-5 scale
  reviewCount: number;
  description: string;
  category: FinancialCategory;
  features: string[];
  affiliateUrl: string;
  badge?: ReviewBadge;
}

/**
 * Business idea interface for entrepreneurship content
 */
export interface BusinessIdea {
  id: string;
  title: string;
  slug: string;
  description: string;
  difficulty: DifficultyLevel;
  startupCost: CostLevel;
  profitPotential: CostLevel;
  category: BusinessIdeaCategory;
  // Extended content for detail pages
  overview?: string;
  gettingStarted?: string[];
  keyRequirements?: string[];
  potentialChallenges?: string[];
  successTips?: string[];
  estimatedInvestment?: string;
  timeToProfit?: string;
}

/**
 * Navigation dropdown item interface
 */
export interface NavigationItem {
  label: string;
  href: string;
  description: string;
}
