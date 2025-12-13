import {
  Hero,
  SocialProof,
  HowItWorks,
  ReviewsSection,
  BusinessIdeas,
  Testimonials,
  SecondaryCTA,
} from '@/components/sections';
import { softwareReviews, financialReviews } from '@/config/reviews';

export default function Home() {
  return (
    <main>
      <Hero />
      <SocialProof />
      <HowItWorks />
      <ReviewsSection
        id="software-reviews"
        title="Top Software Reviews"
        subtitle="Expert analysis of the best business software"
        reviews={softwareReviews}
        variant="software"
        showViewAll
      />
      <ReviewsSection
        id="financial-reviews"
        title="Financial Product Reviews"
        subtitle="Compare credit cards, loans, and payment solutions"
        reviews={financialReviews}
        variant="financial"
        showViewAll
      />
      <BusinessIdeas />
      <Testimonials />
      <SecondaryCTA />
    </main>
  );
}
