export type CareerMetric = {
  value: string;
  label: string;
  footnote?: string;
};

export const careerMetrics: CareerMetric[] = [
  { value: '~4x', label: 'Avg. ARR growth per company' },
  { value: '$186M', label: 'Invested', footnote: '*Career total' },
  { value: '$5B+', label: 'Total transaction value', footnote: '*Career total' },
  { value: '400+', label: 'Companies met per year' },
];

export const holdingCompanySentence =
  'Lambda Capital is a permanent capital holding company. We take a patient approach and invest for the long term.';