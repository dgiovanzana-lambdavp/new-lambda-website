'use client';

import Link from 'next/link';
import React from 'react';

type PillVariant = 'primary' | 'secondary' | 'secondary-on-navy';

type PillLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: PillVariant;
  className?: string;
  external?: boolean;
  showArrow?: boolean;
};

const variantClasses: Record<PillVariant, string> = {
  primary:
    'bg-accent text-accent-foreground border border-accent hover:bg-accent/90',
  secondary:
    'bg-transparent text-foreground border border-border hover:border-accent hover:text-accent',
  'secondary-on-navy':
    'bg-transparent text-white border border-white/70 hover:bg-white/10',
};

export default function PillLink({
  href,
  children,
  variant = 'primary',
  className = '',
  external = false,
  showArrow = false,
}: PillLinkProps) {
  const classes = [
    'pill-link inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    variantClasses[variant],
    className,
  ].join(' ');

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <span aria-hidden className="text-base leading-none">
          →
        </span>
      ) : null}
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}