import type { GetStaticProps } from 'next';
import Head from 'next/head';

import { fetchAllStats } from '../lib/fetchStats';
import { AllStats } from '../lib/types';

import { MyNavBar } from '../components/modules/MyNavBar';
import { MyPageBanner } from '../components/modules/MyPageBanner';
import { MyFooter } from '../components/modules/MyFooter';
import DoomGauge from '../components/modules/DoomGauge';

import { EarthquakeCard } from '../components/elements/EarthquakeButton';
import { AsteroidCard } from '../components/elements/AsteroidCard';
import { SolarFlareCard } from '../components/elements/SolarFlareCard';
import { VolcanoCard } from '../components/elements/VolcanoCard';
import { CO2Card } from '../components/elements/CO2Card';
import { SpaceJunkCard } from '../components/elements/SpaceJunkCard';
import { DoomClockCard } from '../components/elements/DoomClockCard';

/** ISR: regenerate every 30 minutes. No database required. */
export const getStaticProps: GetStaticProps = async () => {
  const stats = await fetchAllStats();
  return { props: stats, revalidate: 1800 };
};

export default function Index(stats: AllStats) {
  return (
    <>
      <Head>
        <title>Doom-O-Meter — How Doomed Are We Today?</title>
      </Head>

      <MyNavBar />
      <MyPageBanner />

      <main className="mx-auto max-w-6xl px-4 sm:px-6 pb-8">

        {/* ── Doom Gauge ─────────────────────────────────────────────── */}
        <section className="flex flex-col items-center py-10 animate-fade-up">
          <DoomGauge score={stats.doomScore} />
        </section>

        {/* ── Doomsday Clock (full width) ────────────────────────────── */}
        <section className="mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <DoomClockCard />
        </section>

        {/* ── Stat Cards Grid ────────────────────────────────────────── */}
        <section
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          aria-label="Doom indicators"
        >
          <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <EarthquakeCard data={stats.earthquakes} />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: '0.35s' }}>
            <AsteroidCard data={stats.nearEarthObjects} />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <SolarFlareCard data={stats.solarFlares} />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: '0.45s' }}>
            <VolcanoCard data={stats.volcanoes} />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: '0.5s' }}>
            <CO2Card data={stats.co2} />
          </div>
          <div className="animate-fade-up" style={{ animationDelay: '0.55s' }}>
            <SpaceJunkCard data={stats.spaceJunk} />
          </div>
        </section>

        {/* ── Data sources note ──────────────────────────────────────── */}
        <p className="text-center text-xs mt-8" style={{ color: 'rgba(255,255,255,0.2)' }}>
          Sources: USGS · NASA DONKI · NASA NeoWs · NOAA GML · CelesTrak · Bulletin of Atomic Scientists
        </p>
      </main>

      <MyFooter fetchedAt={stats.fetchedAt} />
    </>
  );
}
