'use client';

import React from 'react';
import { ScrollProgress } from '@/components/atoms/ScrollProgress';
import { Navbar } from '@/components/organisms/Navbar';
import { HeroSection } from '@/components/organisms/HeroSection';
import { StorySection } from '@/components/organisms/StorySection';
import { MenuSection } from '@/components/organisms/MenuSection';
import { B2BReservationSection } from '@/components/organisms/B2BReservationSection';
import { Footer } from '@/components/organisms/Footer';
import { WhatsAppModal } from '@/components/organisms/WhatsAppModal';
import { StickyWhatsAppFAB } from '@/components/organisms/StickyWhatsAppFAB';

export const LandingTemplate: React.FC = () => {
  return (
    <div className="min-h-screen bg-heritage-cream text-broth-950 font-sans antialiased selection:bg-heritage-crimson selection:text-white relative">
      {/* Top Viewport Scroll Progress Bar */}
      <ScrollProgress />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <HeroSection />
        <StorySection />
        <MenuSection />
        <B2BReservationSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Dynamic WhatsApp Selector Modal */}
      <WhatsAppModal />

      {/* Floating Action Button */}
      <StickyWhatsAppFAB />
    </div>
  );
};
