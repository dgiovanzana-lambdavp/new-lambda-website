'use client';

import React, { useEffect, useRef, useState } from 'react';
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

function compactClass(compact: boolean) {
  return compact ? 'text-4xl md:text-5xl' : 'text-5xl md:text-6xl';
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
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!animate || reduceMotion || !parsed || started.current) return;
    started.current = true;
    const duration = 900;
    const start = performance.now();
    const to = parsed.number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = to * eased;
      const formatted =
        parsed.number % 1 === 0 ? Math.round(current).toString() : current.toFixed(1);
      setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      if (t < 1) requestAnimationFrame(tick);
      else setDisplay(metric.value);
    };

    requestAnimationFrame(tick);
  }, [animate, metric.value, parsed, reduceMotion]);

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

export default function MetricsRail({ compact = false, enableCountUp = true }: MetricsRailProps) {
  const shouldCount = enableCountUp;

  return (
    <div className="metrics-rail grid grid-cols-2 gap-0 md:grid-cols-4">
      {careerMetrics.map((metric, index) => (
        <div
          key={metric.label}
          className={`metric-cell flex flex-col gap-2 px-4 py-6 md:px-6 md:py-8 ${
            index % 2 === 0 ? 'border-border/80 md:border-r' : ''
          } ${index < 2 ? 'border-b md:border-b-0' : ''} ${index < 3 ? 'md:border-r' : ''}`}
        >
          {shouldCount && parseMetricNumber(metric.value) ? (
            <MetricValue metric={metric} animate={shouldCount} compact={compact} />
          ) : (
            <div
              className={`font-display font-semibold leading-none tracking-tight text-foreground ${compactClass(
                compact
              )}`}
            >
              {metric.value}
            </div>
          )}
          <div className="text-sm leading-snug text-muted md:text-base">
            {metric.label}
            {metric.footnote ? (
              <span className="mt-1 block text-xs text-muted">{metric.footnote}</span>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}