'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { holdingCompanySentence } from '@/lib/career-metrics';
import MetricsRail from '@/components/marketing/MetricsRail';

export default function TeamProofRail() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-kicker mb-4 text-accent">At a glance</p>
          <p className="mb-10 max-w-3xl text-lg leading-relaxed text-[#172136] md:text-xl">
            {holdingCompanySentence}
          </p>
          <MetricsRail compact enableCountUp={false} />
        </motion.div>
      </div>
    </section>
  );
}