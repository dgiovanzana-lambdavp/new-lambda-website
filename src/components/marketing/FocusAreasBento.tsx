'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { focusAreas } from '@/lib/data';

export default function FocusAreasBento() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section-padding bg-[#F3F4F6] scroll-mt-24" id="focus-areas">
      <div className="container-custom">
        <div className="mb-10 grid gap-6 md:mb-14 md:grid-cols-2 md:gap-12 lg:items-end">
          <div>
            <p className="section-kicker mb-4 text-accent">Focus areas</p>
            <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight text-foreground md:text-5xl">
              Our <span className="text-foreground">Focus Areas</span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Lambda Capital invests in vertical market technology. Our portfolio is purposefully
            concentrated, enabling us to provide deep expertise and strategic value to our portfolio
            companies.
          </p>
        </div>

        <motion.div
          className="focus-bento rounded-2xl border border-border bg-white p-4 md:p-6 lg:p-8"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
        >
          <div className="grid grid-cols-1 gap-px bg-border md:grid-cols-2">
            {focusAreas.map((area, index) => (
              <motion.article
                key={area.id}
                className="focus-bento-tile group bg-white p-6 md:p-8"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.06 }}
              >
                <p className="mb-3 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mb-3 text-xl font-semibold leading-snug text-foreground md:text-2xl">
                  {area.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-[#172136] md:text-base">
                  {area.description}
                </p>
                <div className="h-px w-12 bg-accent transition-[width] duration-500 ease-out group-hover:w-20 motion-reduce:transition-none" />
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}