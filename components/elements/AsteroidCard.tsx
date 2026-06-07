import { BaseCard } from './BaseCard';
import { StatsItem } from '../../lib/types';

export function AsteroidCard({ data }: { data: StatsItem }) {
  const severity = data.count > 30 ? 'red' : data.count > 15 ? 'amber' : 'green';
  return <BaseCard icon="☄️" name={data.label} count={data.count} unit={data.unit} severity={severity} error={data.error} detail="Near-Earth Objects tracked by NASA" />;
}
