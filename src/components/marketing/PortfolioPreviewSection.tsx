'use client';

import React from 'react';
import { portfolioCompanies } from '@/lib/data';
import PortfolioPreviewCard from '@/components/marketing/PortfolioPreviewCard';
import PillLink from '@/components/marketing/PillLink';

const featuredCompanies = portfolioCompanies.slice(0, 3);

export default function PortfolioPreviewSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight text-foreground md:text-5xl">
            Portfolio <span className="text-foreground">Companies</span>
          </h2>
          <PillLink
            href="/portfolio"
            variant="secondary"
            showArrow
            className="hidden md:inline-flex"
          >
            View all companies
          </PillLink>
        </div>
        <PillLink href="/portfolio" variant="secondary" showArrow className="mb-8 md:hidden">
          View all companies
        </PillLink>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {featuredCompanies.map((company, index) => (
            <PortfolioPreviewCard key={company.id} company={company} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}