import React from 'react';
import type { PortfolioCompany } from '@/lib/data';

export default function PortfolioPreviewCard({ company }: { company: PortfolioCompany }) {
  return (
    <article className="group flex h-full flex-col">
      <a
        href={company.website}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent group-hover:-translate-y-1 group-hover:border-accent/35 group-hover:shadow-[0_18px_40px_-24px_hsl(210_100%_42%_/_0.45)] motion-reduce:transform-none motion-reduce:shadow-none"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F4F6]">
          <div className="absolute inset-0 flex items-center justify-center p-8 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transform-none md:p-10">
            {company.logo ? (
              <img
                src={company.logo}
                alt={company.name}
                width={240}
                height={96}
                className="max-h-12 w-auto max-w-[80%] object-contain md:max-h-14"
              />
            ) : (
              <span className="text-center font-display text-2xl font-semibold tracking-tight text-[#0E234E] md:text-3xl">
                {company.name}
              </span>
            )}
          </div>
          <span className="pointer-events-none absolute bottom-3 left-3 translate-y-2 rounded-full border border-border bg-white/95 px-3 py-1 text-xs font-semibold text-foreground opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:static motion-reduce:translate-y-0 motion-reduce:opacity-100">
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
    </article>
  );
}