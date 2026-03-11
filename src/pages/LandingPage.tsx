import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/features/HeroSection';
import { ServicesSection } from '@/components/features/ServicesSection';
import { GenZCameraStudio } from '@/components/features/GenZCameraStudio';
import { ContactSection } from '@/components/features/ContactSection';

export function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <GenZCameraStudio />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
