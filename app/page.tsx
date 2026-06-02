'use client';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import ProgramsSection from '@/components/programs-section';
import StoriesSection from '@/components/stories-section';
// import DonateSection from '@/components/donate-section'
// import ContactSection from '@/components/contact-section'
import Footer from '@/components/footer';
import { useData } from '@/hooks/use-data';
export default function Home() {
  const { data, loading, error } = useData();

  console.log(data);
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <StoriesSection />
      {/* <DonateSection /> */}
      {/* <ContactSection /> */}
      <Footer />
    </div>
  );
}
