import React from 'react';
import { holdingCompanySentence } from '@/lib/career-metrics';
import MetricsRail from '@/components/marketing/MetricsRail';
import LoreTicker from '@/components/marketing/LoreTicker';

export default function PermanentCapitalSection() {
  return (
    <>
      <section className="below-hero-band section-padding pb-12 md:pb-16">
        <div className="container-custom">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16 md:items-end">
            <div>
              <p className="section-kicker mb-4 text-accent">Permanent capital</p>
              <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Permanent, Patient <span className="text-foreground">Capital</span>
              </h2>
            </div>
            <p className="max-w-xl text-lg leading-relaxed text-[#172136] md:text-xl">
              {holdingCompanySentence}
            </p>
          </div>
          <div className="mt-12 md:mt-16">
            <MetricsRail />
          </div>
        </div>
      </section>
      <LoreTicker />
    </>
  );
}