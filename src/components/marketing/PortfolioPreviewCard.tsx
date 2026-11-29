'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { PortfolioCompany } from '@/lib/data';

function monogram(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 3)
    .toUpperCase();
}

export default function PortfolioPreviewCard({
  company,
  index,
}: {
  company: PortfolioCompany;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="portfolio-preview-card group flex h-full flex-col"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.08 }}
    >
      <a
        href={company.website}
        target="_blank"
        rel="noopener noreferrer"
        className="portfolio-preview-card-link flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <div className="portfolio-preview-media relative aspect-[16/10] overflow-hidden bg-[#F3F4F6]">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0E234E]/8 to-accent/10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transform-none">
            <span className="font-display text-4xl font-semibold tracking-tight text-[#0E234E]/80 md:text-5xl">
              {monogram(company.name)}
            </span>
          </div>
          <span className="portfolio-preview-pill pointer-events-none absolute bottom-3 left-3 translate-y-2 rounded-full border border-border bg-white/95 px-3 py-1 text-xs font-semibold text-foreground opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:static motion-reduce:translate-y-0 motion-reduce:opacity-100">
            Learn more →
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
          <h3 className="text-xl font-semibold text-foreground">{company.name}</h3>
          <p className="text-sm leading-relaxed text-[#172136]">{company.description}</p>
          <span className="mt-auto inline-flex w-fit rounded-full border border-border bg-[#F3F4F6] px-3 py-1 text-xs font-medium text-[#172136]">
            {company.category}
          </span>
          <span className="text-sm font-semibold text-accent md:sr-only motion-reduce:not-sr-only">
            Learn more →
          </span>
        </div>
      </a>
    </motion.article>
  );
}