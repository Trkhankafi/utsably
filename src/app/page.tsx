import { Hero } from '@/components/homepage/hero';
import { WeddingStory } from '@/components/homepage/wedding-story';
import { FeaturedCollections } from '@/components/homepage/featured-collections';
import { FloralCollection } from '@/components/homepage/floral-collection';
import { InteractiveDemo } from '@/components/homepage/interactive-demo';
import { AiSection } from '@/components/homepage/ai-section';
import { FinalCta, HowItWorks } from '@/components/homepage/how-and-cta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <WeddingStory />
      <FeaturedCollections />
      <FloralCollection />
      <InteractiveDemo />
      <AiSection />
      <HowItWorks />
      <FinalCta />
    </>
  );
}
