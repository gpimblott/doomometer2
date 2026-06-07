import { BaseCard } from './BaseCard';
import { StatsItem } from '../../lib/types';

export function CO2Card({ data }: { data: StatsItem }) {
  // Pre-industrial was 280ppm. 420+ is already alarming. 450 is very bad.
  const severity = data.count > 440 ? 'red' : data.count > 420 ? 'amber' : 'green';
  const preIndustrial = 280;
  const excess = Math.round((data.count - preIndustrial) * 10) / 10;
  return (
    <BaseCard
      icon="🌫️"
      name={data.label}
      count={data.count}
      unit={data.unit}
      severity={severity}
      error={data.error}
      detail={`+${excess} ppm above pre-industrial levels`}
    />
  );
}
