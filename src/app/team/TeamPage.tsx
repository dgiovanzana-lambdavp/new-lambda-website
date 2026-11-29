'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Hero from '@/components/Hero';
import TeamShowcase from '@/components/TeamShowcase';
import TeamProofRail from '@/components/marketing/TeamProofRail';
import NavyCloseSection from '@/components/marketing/NavyCloseSection';
import { teamMembers } from '@/lib/data';

export default function TeamPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section — unchanged */}
      <Hero
        sources={[
          { src: '/team-hero-v6.mp4', type: 'video/mp4' },
          { src: '/team-hero-v6.webm', type: 'video/webm' },
        ]}
        poster="/team-hero-v6-poster.jpg"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-8 text-white">
            Meet Our Team
          </h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            The Lambda Capital team combines deep technical expertise with operational and strategic experience.
          </p>
        </motion.div>
      </Hero>

      <section className="below-hero-band section-padding">
        <div className="container-custom max-w-6xl">
          {teamMembers.map((member, index) => (
            <TeamShowcase key={member.id} member={member} index={index} />
          ))}
        </div>
      </section>

      <TeamProofRail />

      <NavyCloseSection
        heading={
          <>
            Ready to Work with <span className="text-white">Us?</span>
          </>
        }
        primaryHref="/contact"
        primaryLabel="Get In Touch"
        secondaryHref="/portfolio"
        secondaryLabel="View Our Work"
      />
    </div>
  );
}