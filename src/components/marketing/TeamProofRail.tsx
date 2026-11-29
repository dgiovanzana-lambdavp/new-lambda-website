import React from 'react';
import { holdingCompanySentence } from '@/lib/career-metrics';
import MetricsRail from '@/components/marketing/MetricsRail';

export default function TeamProofRail() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <p className="section-kicker mb-4 text-accent">At a glance</p>
        <p className="mb-10 max-w-3xl text-lg leading-relaxed text-[#172136] md:text-xl">
          {holdingCompanySentence}
        </p>
        <MetricsRail compact enableCountUp={false} />
      </div>
    </section>
  );
}