import { AllStats, StatsItem } from './types';

const NASA_API_KEY = process.env.NASA_API_KEY || 'DEMO_KEY';
const DAYS_QUAKE = 7;
const DAYS_NEO = 7;
const DAYS_FLARES = 30;

function daysAgo(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
}

function today(): string {
  return new Date().toISOString().split('T')[0];
}

// ─── Individual fetchers ─────────────────────────────────────────────────────

async function fetchEarthquakes(): Promise<StatsItem> {
  const starttime = new Date(Date.now() - DAYS_QUAKE * 86400000).toISOString();
  const params = new URLSearchParams({ format: 'geojson', starttime, endtime: new Date().toISOString() });
  const res = await fetch(`https://earthquake.usgs.gov/fdsnws/event/1/count?${params}`);
  if (!res.ok) throw new Error('USGS API failed');
  const data = await res.json();
  return { count: data.count, label: 'Earthquakes', unit: `last ${DAYS_QUAKE} days` };
}

async function fetchAsteroids(): Promise<StatsItem> {
  const params = new URLSearchParams({ start_date: today(), api_key: NASA_API_KEY });
  const res = await fetch(`https://api.nasa.gov/neo/rest/v1/feed?${params}`);
  if (!res.ok) throw new Error('NASA NeoWs failed');
  const data = await res.json();
  return { count: data.element_count, label: 'Asteroids', unit: 'passing Earth this week' };
}

async function fetchSolarFlares(): Promise<StatsItem> {
  const params = new URLSearchParams({
    startDate: daysAgo(DAYS_FLARES),
    endDate: today(),
    api_key: NASA_API_KEY,
  });
  const res = await fetch(`https://api.nasa.gov/DONKI/FLR?${params}`);
  if (!res.ok) throw new Error('NASA DONKI FLR failed');
  const data = await res.json();
  // Only count M-class and X-class flares (the dangerous ones)
  const significant = Array.isArray(data)
    ? data.filter((f: { classType?: string }) =>
        f.classType?.startsWith('M') || f.classType?.startsWith('X')
      )
    : [];
  return { count: significant.length, label: 'Solar Flares', unit: `M/X class — last ${DAYS_FLARES} days` };
}

async function fetchVolcanoes(): Promise<StatsItem> {
  const res = await fetch('https://volcanoes.usgs.gov/hans-public/api/volcano/getVolcanoList');
  if (!res.ok) throw new Error('USGS Volcano API failed');
  const data = await res.json();
  const elevated = Array.isArray(data)
    ? data.filter((v: { alertLevel?: string }) =>
        v.alertLevel === 'ORANGE' || v.alertLevel === 'RED'
      )
    : [];
  return { count: elevated.length, label: 'Active Volcanoes', unit: 'at elevated alert (US)' };
}

async function fetchCO2(): Promise<StatsItem> {
  const res = await fetch('https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_daily_mlo.csv');
  if (!res.ok) throw new Error('NOAA CO2 failed');
  const text = await res.text();
  // Skip comment lines (start with #), skip header rows, find last line with a valid CO2 reading
  const dataLines = text
    .split('\n')
    .filter(l => l.trim() && !l.startsWith('#'))
    .reverse(); // start from most recent

  for (const line of dataLines) {
    const parts = line.trim().split(/[\s,]+/);
    // NOAA format: year month day co2ppm  OR  year,month,day,ppm
    // Try index 3 first (standard daily format), then index 4 (some CSV variants)
    for (const idx of [3, 4]) {
      const ppm = parseFloat(parts[idx]);
      if (!isNaN(ppm) && ppm > 350 && ppm < 500) {
        return { count: Math.round(ppm * 10) / 10, label: 'Atmospheric CO₂', unit: 'ppm (Mauna Loa)' };
      }
    }
  }
  throw new Error('CO2 parse failed — no valid reading found');
}

async function fetchSpaceJunk(): Promise<StatsItem> {
  // Fetch CelesTrak box score page (small HTML) and parse debris total
  const res = await fetch('https://celestrak.org/satcat/boxscore.php', {
    headers: { 'User-Agent': 'Doomometer/2.0 (hobby project)' },
  });
  if (!res.ok) throw new Error('CelesTrak failed');
  const html = await res.text();
  // Extract the "DEB" row total — last <td> on the DEB row
  const debRow = html.match(/DEB(?:[^<]*<\/td>)(?:\s*<td[^>]*>[^<]*<\/td>){2}\s*<td[^>]*>([\d,]+)<\/td>/);
  if (debRow) {
    const count = parseInt(debRow[1].replace(/,/g, ''), 10);
    if (!isNaN(count) && count > 0) {
      return { count, label: 'Space Junk', unit: 'tracked objects in orbit' };
    }
  }
  // Fallback to last known approximate count
  return { count: 27000, label: 'Space Junk', unit: 'tracked objects in orbit' };
}

// ─── Doom score calculation ──────────────────────────────────────────────────

function calculateDoomScore(stats: Omit<AllStats, 'doomScore' | 'fetchedAt'>): number {
  let score = 0;

  // Earthquakes (max 18 pts) — 200–600 in 7 days is normal
  if (stats.earthquakes.count > 800) score += 18;
  else if (stats.earthquakes.count > 400) score += 12;
  else if (stats.earthquakes.count > 100) score += 6;
  else score += 2;

  // Asteroids (max 18 pts) — depends on week
  if (stats.nearEarthObjects.count > 30) score += 18;
  else if (stats.nearEarthObjects.count > 15) score += 10;
  else if (stats.nearEarthObjects.count > 5) score += 5;
  else score += 2;

  // Solar Flares M/X (max 15 pts) — solar max ~5–15/month
  if (stats.solarFlares.count > 15) score += 15;
  else if (stats.solarFlares.count > 5) score += 9;
  else if (stats.solarFlares.count > 1) score += 4;

  // Volcanoes at elevated alert (max 14 pts) — US only
  if (stats.volcanoes.count > 8) score += 14;
  else if (stats.volcanoes.count > 3) score += 8;
  else if (stats.volcanoes.count >= 1) score += 4;

  // CO2 ppm — pre-industrial 280ppm, current ~427ppm (max 20 pts)
  const co2 = stats.co2.count;
  if (co2 > 450) score += 20;
  else if (co2 > 430) score += 16;
  else if (co2 > 420) score += 13;
  else if (co2 > 400) score += 8;
  else score += 3;

  // Space Junk — ~27,000 tracked (max 15 pts)
  if (stats.spaceJunk.count > 30000) score += 15;
  else if (stats.spaceJunk.count > 25000) score += 11;
  else if (stats.spaceJunk.count > 15000) score += 6;
  else score += 2;

  return Math.min(100, Math.round(score));
}

// ─── Main export ─────────────────────────────────────────────────────────────

export async function fetchAllStats(): Promise<AllStats> {
  const results = await Promise.allSettled([
    fetchEarthquakes(),
    fetchAsteroids(),
    fetchSolarFlares(),
    fetchVolcanoes(),
    fetchCO2(),
    fetchSpaceJunk(),
  ]);

  const [earthquakes, nearEarthObjects, solarFlares, volcanoes, co2, spaceJunk] = results.map(
    (r, i): StatsItem => {
      if (r.status === 'fulfilled') return r.value;
      const fallbacks: StatsItem[] = [
        { count: 350, label: 'Earthquakes', unit: 'last 7 days', error: true },
        { count: 12, label: 'Asteroids', unit: 'passing Earth this week', error: true },
        { count: 5, label: 'Solar Flares', unit: 'M/X class — last 30 days', error: true },
        { count: 3, label: 'Active Volcanoes', unit: 'at elevated alert (US)', error: true },
        { count: 427, label: 'Atmospheric CO₂', unit: 'ppm (Mauna Loa)', error: true },
        { count: 27000, label: 'Space Junk', unit: 'tracked objects in orbit', error: true },
      ];
      console.error(`fetchAllStats[${i}] failed:`, r.reason);
      return fallbacks[i];
    }
  );

  const partial = { earthquakes, nearEarthObjects, solarFlares, volcanoes, co2, spaceJunk };
  const doomScore = calculateDoomScore(partial);

  return { ...partial, doomScore, fetchedAt: new Date().toISOString() };
}
