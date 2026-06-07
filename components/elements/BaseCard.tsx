import { useEffect, useRef, useState } from 'react';

type Severity = 'green' | 'amber' | 'red' | 'blue';

interface BaseCardProps {
  icon: string;
  name: string;
  count: number;
  unit: string;
  severity: Severity;
  error?: boolean;
  /** Optional extra detail line */
  detail?: string;
}

const SEVERITY_COLORS: Record<Severity, string> = {
  green: 'var(--doom-green)',
  amber: 'var(--doom-amber)',
  red:   'var(--doom-red)',
  blue:  'var(--doom-blue)',
};

export function BaseCard({ icon, name, count, unit, severity, error, detail }: BaseCardProps) {
  const [display, setDisplay] = useState(0);
  const color = SEVERITY_COLORS[severity];

  // Count-up animation
  useEffect(() => {
    if (count === 0) return;
    let start = 0;
    const duration = 1400;
    const startTime = performance.now();
    const isFloat = count % 1 !== 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = eased * count;
      setDisplay(isFloat ? Math.round(value * 10) / 10 : Math.round(value));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [count]);

  const formatted = display >= 10000
    ? display.toLocaleString()
    : count % 1 !== 0
    ? display.toFixed(1)
    : display.toString();

  return (
    <div className={`glass stat-card severity-${severity} p-5 flex flex-col gap-3 glow-${severity}`}>
      {/* Icon & name */}
      <div className="flex items-start justify-between">
        <span className="text-3xl leading-none">{icon}</span>
        {error && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.3)' }}>
            est.
          </span>
        )}
      </div>

      {/* Count */}
      <div className="stat-card-count" style={{ color }}>
        {formatted}
      </div>

      {/* Labels */}
      <div>
        <div className="text-sm font-semibold" style={{ color: 'var(--doom-text)' }}>{name}</div>
        <div className="text-xs mt-0.5" style={{ color: 'var(--doom-muted)' }}>{unit}</div>
        {detail && <div className="text-xs mt-1 opacity-60" style={{ color }}>{detail}</div>}
      </div>
    </div>
  );
}