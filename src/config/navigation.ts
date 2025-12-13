import type { NavigationItem } from '@/types/reviews';

/**
 * Software category dropdown items for main navigation
 */
export const softwareDropdownItems: NavigationItem[] = [
  {
    label: 'All Software Reviews',
    href: '/blog/software-reviews',
    description: 'Browse all software reviews and comparisons',
  },
  {
    label: 'HubSpot CRM Review',
    href: '/blog/software-reviews/hubspot-crm-review',
    description: 'In-depth review for small businesses',
  },
  {
    label: 'Best Project Management Tools',
    href: '/blog/software-reviews/best-project-management-tools',
    description: 'Top 10 tools for remote teams',
  },
  {
    label: 'Email Marketing Comparison',
    href: '/blog/software-reviews/email-marketing-comparison',
    description: 'Mailchimp vs ConvertKit vs ActiveCampaign',
  },
];

/**
 * Financial products dropdown items for main navigation
 */
export const financialDropdownItems: NavigationItem[] = [
  {
    label: 'All Financial Reviews',
    href: '/blog/financial-reviews',
    description: 'Browse all financial product reviews',
  },
  {
    label: 'Best Business Credit Cards',
    href: '/blog/financial-reviews/best-business-credit-cards',
    description: 'Maximize your rewards in 2024',
  },
  {
    label: 'Small Business Loans Guide',
    href: '/blog/financial-reviews/small-business-loans-guide',
    description: 'Complete funding guide',
  },
  {
    label: 'Payment Processing Comparison',
    href: '/blog/financial-reviews/payment-processing-comparison',
    description: 'Square vs Stripe vs PayPal',
  },
];
