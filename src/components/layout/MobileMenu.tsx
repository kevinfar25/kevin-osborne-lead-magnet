'use client';

import { useState } from 'react';
import Link from 'next/link';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuSections = [
  {
    title: 'Software Reviews',
    items: [
      { label: 'CRM Software', href: '#software-reviews' },
      { label: 'Email Marketing', href: '#software-reviews' },
      { label: 'Project Management', href: '#software-reviews' },
      { label: 'Analytics', href: '#software-reviews' },
    ],
  },
  {
    title: 'Financial Reviews',
    items: [
      { label: 'Credit Cards', href: '#financial-reviews' },
      { label: 'Business Loans', href: '#financial-reviews' },
      { label: 'Insurance', href: '#financial-reviews' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Business Ideas', href: '#business-ideas' },
    ],
  },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  return (
    <div className="lg:hidden absolute top-full left-0 right-0 bg-[var(--bg-primary)] border-b border-[var(--border)]">
      <div className="container mx-auto px-4 py-4">
        {menuSections.map((section) => (
          <div key={section.title} className="border-b border-[var(--border)] last:border-b-0">
            <button
              onClick={() =>
                setExpandedSection(expandedSection === section.title ? null : section.title)
              }
              className="flex items-center justify-between w-full py-4 text-left"
            >
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {section.title}
              </span>
              <svg
                className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                  expandedSection === section.title ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {expandedSection === section.title && (
              <div className="pb-4 pl-4 flex flex-col gap-2">
                {section.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors py-2"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Mobile CTA */}
        <div className="pt-4">
          <Link
            href="#quiz"
            onClick={onClose}
            className="btn-accent block w-full text-center py-3 rounded-xl font-semibold"
          >
            Start Free Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}
