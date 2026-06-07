import { BaseCard } from './BaseCard';
import { StatsItem } from '../../lib/types';

export function SolarFlareCard({ data }: { data: StatsItem }) {
  const severity = data.count > 15 ? 'red' : data.count > 5 ? 'amber' : 'green';
  return <BaseCard icon="☀️" name={data.label} count={data.count} unit={data.unit} severity={severity} error={data.error} detail="M and X class only — the scary ones" />;
}
