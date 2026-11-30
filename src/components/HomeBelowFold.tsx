'use client';

import dynamic from 'next/dynamic';

const AboutSection = dynamic(() => import('@/components/AboutSection'));
const ServicesSection = dynamic(() => import('@/components/ServicesSection'));
const PortfolioSection = dynamic(() => import('@/components/PortfolioSection'));
const CTASection = dynamic(() => import('@/components/CTASection'));
const FAQSection = dynamic(() => import('@/components/FAQSection'));
const ContactSection = dynamic(() => import('@/components/ContactSection'));

/**
 * Code-splits below-the-fold client sections into separate JS chunks while
 * preserving full server-side HTML rendering for SEO.
 */
export default function HomeBelowFold() {
  return (
    <>
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <CTASection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
