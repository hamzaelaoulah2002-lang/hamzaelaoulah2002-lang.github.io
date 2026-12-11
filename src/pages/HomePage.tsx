import { useEffect } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { KpiStrip } from '../components/home/KpiStrip';
import { EngineeringStackBar } from '../components/home/EngineeringStackBar';
import { FeaturedProjects } from '../components/home/FeaturedProjects';
import { AboutTimeline } from '../components/home/AboutTimeline';
import { SkillsMatrix } from '../components/home/SkillsMatrix';
import { ExperienceSection } from '../components/home/ExperienceSection';
import { CvSection } from '../components/home/CvSection';
import { ContactSection } from '../components/home/ContactSection';
import { SITE_CONFIG } from '../config/site';

export function HomePage() {
  useEffect(() => {
    document.title = `${SITE_CONFIG.fullName} | Portfolio d'Ingénieur — Génie Électrique & Énergies Renouvelables`;
  }, []);

  return (
    <>
      <HeroSection />
      <KpiStrip />
      <EngineeringStackBar />
      <FeaturedProjects />
      <AboutTimeline />
      <SkillsMatrix />
      <ExperienceSection />
      <CvSection />
      <ContactSection />
    </>
  );
}
