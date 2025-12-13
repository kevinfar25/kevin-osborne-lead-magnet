'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NavDropdown } from './NavDropdown';

const softwareCategories = [
  { label: 'CRM Software', href: '#software-reviews', description: 'Customer relationship management' },
  { label: 'Email Marketing', href: '#software-reviews', description: 'Email automation tools' },
  { label: 'Project Management', href: '#software-reviews', description: 'Team collaboration tools' },
  { label: 'Analytics', href: '#software-reviews', description: 'Data and insights platforms' },
  { label: 'Accounting', href: '#software-reviews', description: 'Financial management software' },
  { label: 'E-commerce', href: '#software-reviews', description: 'Online store platforms' },
];

const financialCategories = [
  { label: 'Credit Cards', href: '#financial-reviews', description: 'Business credit cards' },
  { label: 'Business Loans', href: '#financial-reviews', description: 'Funding options' },
  { label: 'Insurance', href: '#financial-reviews', description: 'Business insurance' },
  { label: 'Payment Processing', href: '#financial-reviews', description: 'Accept payments online' },
];

export function Navigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <nav className="flex items-center gap-1">
      {/* Software Reviews Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown('software')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-white/5">
          Software Reviews
          <svg
            className={`w-4 h-4 transition-transform ${activeDropdown === 'software' ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <NavDropdown
          isOpen={activeDropdown === 'software'}
          items={softwareCategories}
        />
      </div>

      {/* Financial Reviews Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown('financial')}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-white/5">
          Financial Reviews
          <svg
            className={`w-4 h-4 transition-transform ${activeDropdown === 'financial' ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        <NavDropdown
          isOpen={activeDropdown === 'financial'}
          items={financialCategories}
        />
      </div>

      {/* Business Ideas Link */}
      <Link
        href="#business-ideas"
        className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-white/5"
      >
        Business Ideas
      </Link>
    </nav>
  );
}
