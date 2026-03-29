'use client';

import { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { HeroScrollCanvas } from '@/components/HeroScrollCanvas';
import { HeroOverlayContent } from '@/components/HeroOverlayContent';
import { AboutSection } from '@/components/AboutSection';
import { SkillsSection } from '@/components/SkillsSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Start tracking from top of viewport, finish tracking when bottom of container leaves viewport
    offset: ["start start", "end end"]
  });

  return (
    <main className="bg-primary min-h-screen">
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <HeroScrollCanvas 
            scrollYProgress={scrollYProgress} 
            totalFrames={240} 
            imageFolderPath="/images/Port_frame" 
          />
          <HeroOverlayContent scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Main Content Areas */}
      <div className="bg-primary relative z-20 w-full overflow-hidden pb-12">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
