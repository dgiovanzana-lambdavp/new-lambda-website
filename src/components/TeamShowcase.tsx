'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TeamMember } from '@/lib/data';

const BIO_CHIPS: Record<string, string[]> = {
  'domenic-giovanzana': ['Caio Terra Academy'],
  'seamus-ruiz-earle': ['Forbes 30 Under 30, 2022', 'Pavilion', 'Dreamforce'],
  'cameron-broussard': ['SS&C Blue Prism'],
};

function SocialLinks({ member }: { member: TeamMember }) {
  const linkClass =
    'inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

  return (
    <div className="flex flex-wrap gap-3 pt-4">
      {member.email ? (
        <a
          href={`mailto:${member.email}`}
          className={linkClass}
          aria-label={`Email ${member.name}`}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </a>
      ) : null}
      {member.linkedin ? (
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
          aria-label={`${member.name} on LinkedIn`}
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
      ) : null}
    </div>
  );
}

export default function TeamShowcase({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const reverse = index % 2 === 1;
  const chips = BIO_CHIPS[member.id] ?? [];

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className="scroll-mt-28 grid items-start gap-10 border-b border-border py-16 last:border-b-0 md:grid-cols-2 md:gap-12 lg:gap-16 lg:py-24"
    >
      <div className={`w-full ${reverse ? 'md:order-2' : ''}`}>
        <div className="team-portrait-sticky relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl border border-border bg-[#F3F4F6] shadow-sm md:max-w-none">
          {member.image ? (
            <img
              src={member.image}
              alt={member.name}
              width={800}
              height={1000}
              loading={index === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 h-full w-full object-cover ${
                member.id === 'cameron-broussard' ? 'scale-[1.08] object-[center_15%]' : ''
              }`}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-accent">
              <span className="font-display text-4xl font-bold text-white md:text-5xl">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className={`flex flex-col justify-center ${reverse ? 'md:order-1' : ''}`}>
        <h2 className="mb-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {member.name}
        </h2>
        <p className="text-lg font-semibold text-accent md:text-xl">{member.title}</p>
        {member.subtitle ? (
          <p className="section-kicker mt-2 text-muted">{member.subtitle}</p>
        ) : null}
        {chips.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-border bg-[#F3F4F6] px-3 py-1 text-xs font-medium text-[#172136]"
              >
                {chip}
              </li>
            ))}
          </ul>
        ) : null}
        {member.bio ? (
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-[#172136] md:text-lg">
            {member.bio}
          </p>
        ) : null}
        <SocialLinks member={member} />
      </div>
    </motion.article>
  );
}