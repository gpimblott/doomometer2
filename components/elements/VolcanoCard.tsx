import { BaseCard } from './BaseCard';
import { StatsItem } from '../../lib/types';

export function VolcanoCard({ data }: { data: StatsItem }) {
  const severity = data.count > 8 ? 'red' : data.count > 3 ? 'amber' : 'green';
  return <BaseCard icon="🌋" name={data.label} count={data.count} unit={data.unit} severity={severity} error={data.error} detail="Orange or Red alert level — USGS" />;
}
