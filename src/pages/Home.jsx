import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import IndustriesSection from '@/components/sections/IndustriesSection';
import AboutSection from '@/components/sections/AboutSection';
import AIPlatformSection from '@/components/sections/AIPlatformSection';
import ContactSection from '@/components/sections/ContactSection';
import FooterSection from '@/components/sections/FooterSection';

const HERO_IMAGE = 'https://media.base44.com/images/public/6a3a017dade2519962120550/24b923bcb_generated_250be512.png';
const SERVICE_IMAGES = [
  'https://media.base44.com/images/public/6a3a017dade2519962120550/fd4e435bb_generated_7ba36e37.png',
  'https://media.base44.com/images/public/6a3a017dade2519962120550/95acb6783_generated_c2d8c8bd.png',
  'https://media.base44.com/images/public/6a3a017dade2519962120550/6fe1fd105_generated_fea5143f.png',
];
const ABOUT_IMAGE = 'https://media.base44.com/images/public/6a3a017dade2519962120550/aeec99502_generated_570c74f6.png';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-50">
      <Navbar />
      <HeroSection heroImage={HERO_IMAGE} />
      <div className="relative">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800/50 to-transparent" />
        </div>
        <ServicesSection />
      </div>
      <ProcessSection />
      <IndustriesSection />
      <AIPlatformSection />
      <AboutSection aboutImage={ABOUT_IMAGE} />
      <ContactSection />
      <FooterSection />
    </div>
  );
}