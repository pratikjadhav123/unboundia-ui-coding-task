import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import PartnersSection from '@/components/sections/PartnersSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import SEOSection from '@/components/sections/SEOSection';
import AchievementSection from '@/components/sections/AchievementSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import ContactSection from '@/components/sections/ContactSection';
import styles from './page.module.scss';

export default function Home() {
  return (
    <div className={styles.home}>
      <HeroSection />
      <div style={{ marginTop: '-186px' }}>
        <PartnersSection />
        <FeaturesSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <SEOSection />
        <AchievementSection />
        <TestimonialsSection />
        <ContactSection />
      </div>
    </div>
  );
}
