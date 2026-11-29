'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { holdingCompanySentence } from '@/lib/career-metrics';
import MetricsRail from '@/components/marketing/MetricsRail';
import LoreTicker from '@/components/marketing/LoreTicker';

export default function PermanentCapitalSection() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="below-hero-band section-padding pb-12 md:pb-16">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16 md:items-end">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
            >
              <p className="section-kicker mb-4 text-accent">Permanent capital</p>
              <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Permanent, Patient <span className="text-foreground">Capital</span>
              </h2>
            </motion.div>
            <motion.p
              className="max-w-xl text-lg leading-relaxed text-[#172136] md:text-xl"
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.08 }}
            >
              {holdingCompanySentence}
            </motion.p>
          </div>
          <motion.div
            className="mt-12 md:mt-16"
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.12 }}
          >
            <MetricsRail />
          </motion.div>
        </div>
      </section>
      <LoreTicker />
    </>
  );
}