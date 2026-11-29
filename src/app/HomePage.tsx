'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import Button from '@/components/Button';
import PermanentCapitalSection from '@/components/marketing/PermanentCapitalSection';
import FocusAreasBento from '@/components/marketing/FocusAreasBento';
import PortfolioPreviewSection from '@/components/marketing/PortfolioPreviewSection';
import NavyCloseSection from '@/components/marketing/NavyCloseSection';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section — unchanged */}
      <Hero sources={[{ src: '/Defense-plus.mp4', type: 'video/mp4' }]}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white">
            Lambda Capital
          </h1>

          <motion.p
            className="text-xl md:text-2xl lg:text-3xl text-white mb-8 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Growth capital investments in vertical software
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button href="/contact" variant="white" size="lg">
              Apply for funding
            </Button>
          </motion.div>
        </motion.div>
      </Hero>

      <PermanentCapitalSection />
      <FocusAreasBento />
      <PortfolioPreviewSection />
      <NavyCloseSection
        heading={
          <>
            Ready to Build the <span className="text-white">Future?</span>
          </>
        }
        supporting="If you're building vertical software in our focus areas, Lambda Capital would love to hear from you."
        primaryHref="/contact"
        primaryLabel="Get In Touch"
        secondaryHref="/portfolio"
        secondaryLabel="View Portfolio"
      />
    </div>
  );
}