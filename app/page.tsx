import { Hero } from '@/components/hero';
import { BrandStory } from '@/components/brand-story';
import { MenuSection } from '@/components/menu-section';
import { SpiceMeter } from '@/components/spice-meter';
import { ChallengeSection } from '@/components/challenge-section';
import { HallOfFlame } from '@/components/hall-of-flame';
import { Gallery } from '@/components/gallery';
import { Testimonials } from '@/components/testimonials';
import { LocationSection } from '@/components/location-section';
import { FinalCTA } from '@/components/final-cta';
import { Footer } from '@/components/footer';
import { Navbar } from '@/components/navbar';

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg-color)] font-sans">
      <Navbar />
      <Hero />
      <BrandStory />
      <MenuSection />
      <SpiceMeter />
      <ChallengeSection />
      <HallOfFlame />
      <Gallery />
      {/* <Testimonials /> */}
      <LocationSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
