import { Navbar } from '@/components/layout/navbar';
import { HeroSection } from '@/components/sections/hero';
import { StatsSection } from '@/components/sections/stats';
import { FeatureGrid } from '@/components/sections/feature-grid';
import { FaqSection } from '@/components/sections/faq';
import { Footer } from '@/components/layout/footer';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 text-slate-100">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeatureGrid />
      <FaqSection />
      <Footer />
    </main>
  );
}
