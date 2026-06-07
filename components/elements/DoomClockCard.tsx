import { useEffect, useState } from 'react';
import { DOOMSDAY_CLOCK } from '../../lib/types';

export function DoomClockCard() {
  const { secondsToMidnight, lastUpdated, note } = DOOMSDAY_CLOCK;
  const [tick, setTick] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => !t), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass stat-card severity-red p-6 glow-red col-span-full">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Clock display */}
        <div className="flex-shrink-0 text-center">
          <div className="text-5xl mb-2">⏰</div>
          <div
            className="font-doom text-6xl sm:text-7xl font-black leading-none"
            style={{ color: 'var(--doom-red)' }}
          >
            {secondsToMidnight}
            <span
              className="text-4xl"
              style={{ opacity: tick ? 1 : 0, transition: 'opacity 0.1s' }}
            >s</span>
          </div>
          <div className="text-sm mt-1 font-doom tracking-widest uppercase" style={{ color: 'rgba(255, 45, 85, 0.6)' }}>
            to midnight
          </div>
        </div>

        {/* Description */}
        <div className="flex-1 text-center sm:text-left">
          <div className="text-xl font-bold mb-1" style={{ color: 'var(--doom-text)' }}>
            The Doomsday Clock
          </div>
          <div className="text-sm mb-3" style={{ color: 'var(--doom-muted)' }}>
            Set by the Bulletin of Atomic Scientists · Updated {lastUpdated}
          </div>
          <div
            className="inline-block text-xs px-3 py-1 rounded-full font-doom tracking-widest uppercase animate-pulse-slow"
            style={{ background: 'rgba(255, 45, 85, 0.15)', color: 'var(--doom-red)', border: '1px solid rgba(255,45,85,0.3)' }}
          >
            ⚠ {note}
          </div>
          <p className="mt-3 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            The closer to midnight, the closer humanity is to global catastrophe. 
            Factors include nuclear risk, climate change, AI threats, and geopolitical instability.
          </p>
        </div>
      </div>
    </div>
  );
}
