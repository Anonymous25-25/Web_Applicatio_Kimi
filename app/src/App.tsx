import { AppProvider } from '@/context/AppContext';
import { Navigation } from '@/components/Navigation';
import { CustomCursor } from '@/components/CustomCursor';
import { NoiseOverlay } from '@/components/NoiseOverlay';
import { AmbientOrbs } from '@/components/AmbientOrbs';
import { ScrollProgress } from '@/components/ScrollProgress';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { ServicesSection } from '@/sections/ServicesSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { FooterSection } from '@/sections/FooterSection';

function App() {
  return (
    <AppProvider>
      <div className="relative min-h-screen bg-black text-bone selection:bg-ember/30 selection:text-bone cursor-none md:cursor-none">
        {/* Global ambient layers */}
        <AmbientOrbs />
        <NoiseOverlay />
        <CustomCursor />
        <ScrollProgress />

        {/* Navigation */}
        <Navigation />

        {/* Main content */}
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <ProjectsSection />
        </main>

        {/* Footer */}
        <FooterSection />
      </div>
    </AppProvider>
  );
}

export default App;
