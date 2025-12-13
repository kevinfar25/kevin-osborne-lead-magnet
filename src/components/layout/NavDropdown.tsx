'use client';

import Link from 'next/link';

interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface NavDropdownProps {
  isOpen: boolean;
  items: NavDropdownItem[];
}

export function NavDropdown({ isOpen, items }: NavDropdownProps) {
  if (!isOpen) return null;

  return (
    <div className="absolute top-full left-0 pt-2 w-72">
      <div className="bg-[#12121a]/95 backdrop-blur-xl border border-[var(--border)] rounded-xl p-2 shadow-2xl">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col gap-0.5 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group"
          >
            <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
              {item.label}
            </span>
            {item.description && (
              <span className="text-xs text-[var(--text-muted)]">
                {item.description}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
