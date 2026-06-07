'use client';

import { useEffect, useState } from 'react';

interface DoomGaugeProps {
  score: number; // 0–100
}

// ─── Gauge geometry ──────────────────────────────────────────────────────────
const CX = 160; // centre x
const CY = 148; // centre y (near bottom of SVG so arc opens upward)
const R  = 120; // radius

const STATUS_LEVELS = [
  { threshold: 0,  label: 'SAFE',     color: '#30d158' },
  { threshold: 26, label: 'ELEVATED', color: '#ff9f0a' },
  { threshold: 51, label: 'DANGER',   color: '#ff6b35' },
  { threshold: 76, label: 'DOOMED',   color: '#ff2d55' },
];

function getStatus(score: number) {
  return [...STATUS_LEVELS].reverse().find(s => score >= s.threshold) ?? STATUS_LEVELS[0];
}

/**
 * Convert mathematical polar angle → SVG coordinate.
 * 0° = right, 90° = up, 180° = left.
 * SVG Y-axis is flipped, so we subtract r·sin.
 */
function polar(angleDeg: number, radius = R) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY - radius * Math.sin(rad) };
}

// Arc endpoints: 180° = left, 0° = right
const LEFT  = polar(180);
const RIGHT = polar(0);

// Static background arc path (full semicircle, sweep-flag=1 = clockwise = upward in screen coords)
const BG_PATH = `M ${LEFT.x} ${LEFT.y} A ${R} ${R} 0 0 1 ${RIGHT.x} ${RIGHT.y}`;

function buildFillPath(score: number) {
  if (score <= 0) return '';
  if (score >= 100) return BG_PATH; // full arc
  // Score maps: 0% → 180° (left), 100% → 0° (right)
  const angle = 180 - (score / 100) * 180;
  const end = polar(angle);
  // large-arc-flag is ALWAYS 0: our fill arc is always ≤ 180°
  return `M ${LEFT.x} ${LEFT.y} A ${R} ${R} 0 0 1 ${end.x} ${end.y}`;
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function DoomGauge({ score }: DoomGaugeProps) {
  const [display, setDisplay] = useState(0);
  const [ready, setReady]   = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setReady(true);
      let startTime = 0;
      const duration = 1800;
      const tick = (now: number) => {
        if (!startTime) startTime = now;
        const p = Math.min((now - startTime) / duration, 1);
        const e = 1 - Math.pow(1 - p, 3); // ease-out cubic
        setDisplay(Math.round(e * score));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 300);
    return () => clearTimeout(t);
  }, [score]);

  const status     = getStatus(display);
  const fillPath   = buildFillPath(display);

  // Needle angle: 0% → 180° (left), 100% → 0° (right)
  const needleAngle = ready ? 180 - (display / 100) * 180 : 180;
  const needleTip   = polar(needleAngle, R - 14);

  return (
    <div className="flex flex-col items-center gap-4 w-full">

      {/* ── SVG arc ── */}
      <div className="w-full max-w-xs sm:max-w-sm">
        <svg
          viewBox="0 0 320 160"
          width="100%"
          style={{ overflow: 'visible', display: 'block' }}
          role="img"
          aria-label={`Doom level: ${display}% — ${status.label}`}
        >
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#30d158" />
              <stop offset="45%"  stopColor="#ff9f0a" />
              <stop offset="100%" stopColor="#ff2d55" />
            </linearGradient>
            <filter id="glowFilter">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>

          {/* Tick marks at 0, 25, 50, 75, 100 */}
          {[0, 25, 50, 75, 100].map(pct => {
            const a = 180 - (pct / 100) * 180;
            const inner = polar(a, R + 8);
            const outer = polar(a, R + 22);
            return (
              <line
                key={pct}
                x1={inner.x} y1={inner.y}
                x2={outer.x} y2={outer.y}
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
            );
          })}

          {/* Labels */}
          <text x={LEFT.x  - 2} y={CY + 22} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="12" fontFamily="Inter, sans-serif">0</text>
          <text x={RIGHT.x + 2} y={CY + 22} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="12" fontFamily="Inter, sans-serif">100</text>

          {/* Background track */}
          <path d={BG_PATH} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="20" strokeLinecap="round" />

          {/* Coloured fill */}
          {fillPath && (
            <path
              d={fillPath}
              fill="none"
              stroke="url(#arcGrad)"
              strokeWidth="20"
              strokeLinecap="round"
              filter="url(#glowFilter)"
              style={{ transition: 'd 0s' }} // d is not animatable; needle handles animation
            />
          )}

          {/* Needle — animates via x2/y2 transition */}
          <line
            x1={CX} y1={CY}
            x2={needleTip.x} y2={needleTip.y}
            stroke={status.color}
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#glowFilter)"
            style={{ transition: 'x2 1.8s cubic-bezier(0.34,1.56,0.64,1), y2 1.8s cubic-bezier(0.34,1.56,0.64,1)' }}
          />

          {/* Hub */}
          <circle cx={CX} cy={CY} r={11} fill={status.color} filter="url(#glowFilter)" style={{ transition: 'fill 0.5s' }} />
          <circle cx={CX} cy={CY} r={5}  fill="#ffffff" />
        </svg>
      </div>

      {/* ── Score number (below the SVG, centred) ── */}
      <div className="text-center -mt-2">
        <div
          className="font-doom font-black leading-none"
          style={{
            fontSize: 'clamp(3rem, 10vw, 4.5rem)',
            color: status.color,
            transition: 'color 0.5s ease',
          }}
        >
          {display}
          <span style={{ fontSize: '45%', opacity: 0.6, marginLeft: '3px' }}>%</span>
        </div>
      </div>

      {/* ── Status badge ── */}
      <div
        className="status-badge"
        style={{
          color: status.color,
          borderColor: `${status.color}66`,
          backgroundColor: `${status.color}1a`,
        }}
      >
        <span
          className="inline-block w-2 h-2 rounded-full animate-pulse-slow"
          style={{ backgroundColor: status.color }}
        />
        {status.label}
      </div>

      {/* ── Flavour text ── */}
      <p className="text-center text-sm animate-fade-up" style={{ color: 'rgba(255,255,255,0.38)', maxWidth: '260px', animationDelay: '0.8s' }}>
        {display >= 76 ? "It's been nice knowing you." :
         display >= 51 ? "Might be time to panic. Or not. Probably not." :
         display >= 26 ? "Things are a bit spicy out there." :
         "Surprisingly chill. Enjoy it while it lasts."}
      </p>
    </div>
  );
}
