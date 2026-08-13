import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { CinematicLoader } from './components/Loader/CinematicLoader';
import { Scene } from './components/Canvas/Scene';
import { Navbar } from './components/UI/Navbar';
import { HeroSection } from './components/Sections/HeroSection';
import { AboutSection } from './components/Sections/AboutSection';
import { SkillsSection } from './components/Sections/SkillsSection';
import { ServicesSection } from './components/Sections/ServicesSection';
import { SeoDashboardSection } from './components/Sections/SeoDashboardSection';
import { SocialCreativeSection } from './components/Sections/SocialCreativeSection';
import { ProjectsSection } from './components/Sections/ProjectsSection';
import { TimelineSection } from './components/Sections/TimelineSection';
import { WhyChooseMeSection } from './components/Sections/WhyChooseMeSection';
import { WorkProcessSection } from './components/Sections/WorkProcessSection';
import { TestimonialsSection } from './components/Sections/TestimonialsSection';
import { ContactCommandCenter } from './components/Sections/ContactCommandCenter';
import { Footer } from './components/UI/Footer';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollOffset, setScrollOffset] = useState(0);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? scrollY / docHeight : 0;
      setScrollOffset(progress);

      // Section Intersection Logic
      const sections = ['hero', 'about', 'skills', 'services', 'seo', 'creative', 'projects', 'timeline', 'process', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-[#050816] text-white min-h-screen selection:bg-[#00E5FF] selection:text-black">
      {/* Cinematic Energy Ring Loader */}
      {isLoading && <CinematicLoader onLoadingComplete={() => setIsLoading(false)} />}

      {/* 3D Scene Controller */}
      <Scene scrollOffset={scrollOffset} activeSection={activeSection} />

      {/* Main Content Layout Overlay */}
      <div className="relative z-10">
        <Navbar activeSection={activeSection} />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ServicesSection />
          <SeoDashboardSection />
          <SocialCreativeSection />
          <ProjectsSection />
          <TimelineSection />
          <WhyChooseMeSection />
          <WorkProcessSection />
          <TestimonialsSection />
          <ContactCommandCenter />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
