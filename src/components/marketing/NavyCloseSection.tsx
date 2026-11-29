'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import PillLink from '@/components/marketing/PillLink';

type NavyCloseSectionProps = {
  heading: React.ReactNode;
  supporting?: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export default function NavyCloseSection({
  heading,
  supporting,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: NavyCloseSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="navy-close-band section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="mb-6 text-4xl font-semibold leading-[0.95] tracking-tight text-white md:text-5xl">
            {heading}
          </h2>
          {supporting ? (
            <p className="mb-10 text-lg leading-relaxed text-white/75 md:text-xl">{supporting}</p>
          ) : (
            <div className="mb-10" />
          )}
          <div className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <PillLink href={primaryHref} variant="primary" className="sm:min-w-[11rem]">
              {primaryLabel}
            </PillLink>
            <PillLink
              href={secondaryHref}
              variant="secondary-on-navy"
              showArrow
              className="sm:min-w-[11rem]"
            >
              {secondaryLabel}
            </PillLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}