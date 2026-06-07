import { BaseCard } from './BaseCard';
import { StatsItem } from '../../lib/types';

export function SpaceJunkCard({ data }: { data: StatsItem }) {
  const severity = data.count > 30000 ? 'red' : data.count > 20000 ? 'amber' : 'green';
  return <BaseCard icon="🗑️" name={data.label} count={data.count} unit={data.unit} severity={severity} error={data.error} detail="Hurtling around Earth at 28,000 km/h" />;
}
