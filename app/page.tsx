'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PillarsSection from '@/components/PillarsSection';
import FeaturedResourceSection from '@/components/FeaturedResourceSection';
import QuoteSection from '@/components/QuoteSection';
import AboutSection from '@/components/AboutSection';
import ShopSection from '@/components/ShopSection';
import CommunitySection from '@/components/CommunitySection';
import ContactSection from '@/components/ContactSection';
import BuilderManualPage from '@/components/BuilderManualPage';
import Footer from '@/components/Footer';
import manualData from '@/data/manual_data.json';

const TOTAL_PAGES = manualData.length || 40;

export default function Page() {
  const [activeView, setActiveView] = useState<string>('home');

  // Pull Page 1 directly from manual_data.json with a safe fallback
  const pageOneData =
    manualData.find((page: any) => page.pageNumber === 1) || {
      pageNumber: 1,
      title: "THE BUILDER'S MANUAL",
      subtitle: 'PART 1 | THE FOUNDATION',
      chapterTitle: "BUILT IN 3 • THE BUILDER'S MANUAL",
      contentBlocks: [
        { type: 'text', text: 'Fitness is the vehicle. Character is the destination.' },
        {
          type: 'text',
          text: 'A guided field guide for honest reflection, practical action, and lasting growth.',
        },
      ],
    };

  // Start each view at the top when switching tabs/sections
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  // Render full-screen interactive manual cleanly without duplicate site headers/footers
  if (activeView === 'manual') {
    return (
      <main className="min-h-screen bg-black text-white selection:bg-[#a3e635] selection:text-black">
        <BuilderManualPage
          pageData={pageOneData}
          totalPages={TOTAL_PAGES}
          onBackToHome={() => setActiveView('home')}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#a3e635] selection:text-black flex flex-col justify-between">
      <div>
        <Navbar activeView={activeView} setActiveView={setActiveView} />

        <div className="mx-auto max-w-7xl px-6 py-8 md:py-12">
          {activeView === 'home' && (
            <div className="space-y-20 animate-fadeIn">
              <HeroSection
                onExploreManual={() => setActiveView('manual')}
                onJoinCommunity={() => setActiveView('community')}
              />
              <PillarsSection />
              <FeaturedResourceSection onViewShop={() => setActiveView('shop')} />
              <QuoteSection />
            </div>
          )}

          {activeView === 'about' && (
            <div className="animate-fadeIn">
              <AboutSection />
            </div>
          )}

          {activeView === 'shop' && (
            <div className="space-y-12 animate-fadeIn">
              <ShopSection />
            </div>
          )}

          {activeView === 'community' && (
            <div className="animate-fadeIn">
              <CommunitySection onGetInvolved={() => setActiveView('contact')} />
            </div>
          )}

          {activeView === 'contact' && (
            <div className="space-y-12 animate-fadeIn">
              <ContactSection />
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}