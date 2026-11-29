'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { careerMetrics, type CareerMetric } from '@/lib/career-metrics';

type MetricsRailProps = {
  compact?: boolean;
  enableCountUp?: boolean;
};

function parseMetricNumber(value: string): { prefix: string; number: number; suffix: string } | null {
  const match = value.match(/^([^0-9]*)([\d.]+)(.*)$/);
  if (!match) return null;
  const number = parseFloat(match[2]);
  if (Number.isNaN(number)) return null;
  return { prefix: match[1], number, suffix: match[3] };
}

function MetricValue({
  metric,
  animate,
  compact,
}: {
  metric: CareerMetric;
  animate: boolean;
  compact: boolean;
}) {
  const parsed = parseMetricNumber(metric.value);
  const [display, setDisplay] = useState(metric.value);
  const started = useRef(false);

  useEffect(() => {
    if (!animate || !parsed || started.current) return;
    started.current = true;
    const duration = 900;
    const start = performance.now();
    const from = 0;
    const to = parsed.number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (to - from) * eased;
      const formatted =
        parsed.number % 1 === 0 ? Math.round(current).toString() : current.toFixed(1);
      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      if (t < 1) requestAnimationFrame(tick);
      else setDisplay(metric.value);
    };

    requestAnimationFrame(tick);
  }, [animate, metric.value, parsed]);

  return (
    <div
      className={`font-display font-semibold leading-none tracking-tight text-foreground ${compactClass(
        compact
      )}`}
    >
      {display}
    </div>
  );
}

function compactClass(compact: boolean) {
  return compact ? 'text-4xl md:text-5xl' : 'text-5xl md:text-6xl';
}

export default function MetricsRail({ compact = false, enableCountUp = true }: MetricsRailProps) {
  const reduceMotion = useReducedMotion();
  const shouldCount = enableCountUp && !reduceMotion;

  return (
    <motion.div
      className="metrics-rail grid grid-cols-2 gap-0 md:grid-cols-4"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, staggerChildren: 0.08 }}
    >
      {careerMetrics.map((metric, index) => (
        <motion.div
          key={metric.label}
          className={`metric-cell flex flex-col gap-2 px-4 py-6 md:px-6 md:py-8 ${
            index % 2 === 0 ? 'border-border/80 md:border-r' : ''
          } ${index < 2 ? 'border-b md:border-b-0' : ''} ${
            index < 3 ? 'md:border-r' : ''
          }`}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.07 }}
        >
          {shouldCount && parseMetricNumber(metric.value) ? (
            <MetricValue metric={metric} animate={shouldCount} compact={compact} />
          ) : (
            <div className={`font-display font-semibold leading-none tracking-tight text-foreground ${compactClass(compact)}`}>
              {metric.value}
            </div>
          )}
          <div className="text-sm leading-snug text-muted md:text-base">
            {metric.label}
            {metric.footnote ? (
              <span className="mt-1 block text-xs text-muted">{metric.footnote}</span>
            ) : null}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}