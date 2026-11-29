'use client';

import React from 'react';

const ITEMS = [
  'Vertical SaaS',
  'GovTech',
  'Compliance Technology',
  'Niche Mission-Critical Technology',
  'Databento',
  'SafeTraces',
  'PDHI',
] as const;

export default function LoreTicker() {
  return (
    <div
      className="lore-ticker border-y border-border/80 bg-white/95 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-muted"
      aria-label="Focus areas and portfolio companies"
    >
      <div className="lore-ticker-static px-4 text-center normal-case tracking-normal md:hidden">
        {ITEMS.join(' · ')}
      </div>
      <div className="lore-ticker-animated hidden overflow-hidden md:block">
        <div className="lore-ticker-track flex w-max gap-3 px-4">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <span key={`${item}-${i}`} className="inline-flex shrink-0 items-center gap-3">
              <span>{item}</span>
              <span className="text-[#A7AFBE]" aria-hidden>
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}