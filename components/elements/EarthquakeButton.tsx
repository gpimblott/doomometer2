import { BaseCard } from './BaseCard';
import { StatsItem } from '../../lib/types';

export function EarthquakeCard({ data }: { data: StatsItem }) {
  const severity = data.count > 600 ? 'red' : data.count > 200 ? 'amber' : 'green';
  return <BaseCard icon="🌍" name={data.label} count={data.count} unit={data.unit} severity={severity} error={data.error} />;
}