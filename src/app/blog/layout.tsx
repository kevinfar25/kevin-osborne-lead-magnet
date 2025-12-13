import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Luminwise',
  description: 'Expert insights on software, finance, and business from Luminwise.',
};

/**
 * Blog layout wrapper
 * Uses the root layout Header/Footer, so this is minimal
 */
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen pt-20">
      {children}
    </main>
  );
}
