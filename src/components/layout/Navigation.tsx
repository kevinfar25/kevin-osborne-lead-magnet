'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NavDropdown } from './NavDropdown';
import { softwareDropdownItems, financialDropdownItems } from '@/config/navigation';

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
          items={softwareDropdownItems}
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
          items={financialDropdownItems}
        />
      </div>

      {/* Business Ideas Link */}
      <Link
        href="/blog/business-ideas"
        className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-lg hover:bg-white/5"
      >
        Business Ideas
      </Link>
    </nav>
  );
}
