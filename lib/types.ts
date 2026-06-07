/**
 * Shared TypeScript interfaces for the Doomometer
 */

export interface StatsItem {
  count: number;
  label: string;
  unit: string;
  error?: boolean;
}

export interface AllStats {
  earthquakes: StatsItem;
  nearEarthObjects: StatsItem;
  solarFlares: StatsItem;
  volcanoes: StatsItem;
  co2: StatsItem;
  spaceJunk: StatsItem;
  doomScore: number;
  fetchedAt: string;
}

/** The Doomsday Clock — hardcoded, updated manually each year */
export const DOOMSDAY_CLOCK = {
  secondsToMidnight: 85,
  lastUpdated: 'January 2026',
  note: 'Closest to midnight in 79-year history',
};
