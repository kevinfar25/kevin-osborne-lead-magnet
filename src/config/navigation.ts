import type { NavigationItem } from '@/types/reviews';

/**
 * Software category dropdown items for main navigation
 */
export const softwareDropdownItems: NavigationItem[] = [
  {
    label: 'CRM Software',
    href: '/software/crm',
    description: 'Manage customer relationships and sales pipelines',
  },
  {
    label: 'Email Marketing',
    href: '/software/email-marketing',
    description: 'Automate campaigns and grow your subscriber list',
  },
  {
    label: 'Project Management',
    href: '/software/project-management',
    description: 'Organize tasks, teams, and workflows efficiently',
  },
  {
    label: 'Analytics',
    href: '/software/analytics',
    description: 'Track performance and make data-driven decisions',
  },
];

/**
 * Financial products dropdown items for main navigation
 */
export const financialDropdownItems: NavigationItem[] = [
  {
    label: 'Credit Cards',
    href: '/financial/credit-cards',
    description: 'Business credit cards with rewards and benefits',
  },
  {
    label: 'Business Loans',
    href: '/financial/business-loans',
    description: 'Funding options for growth and expansion',
  },
  {
    label: 'Insurance',
    href: '/financial/insurance',
    description: 'Protect your business with the right coverage',
  },
  {
    label: 'Payment Processing',
    href: '/financial/payment-processing',
    description: 'Accept payments seamlessly online and in-store',
  },
];
