import Head from 'next/head';
import Link from 'next/link';
import { MyNavBar } from '../components/modules/MyNavBar';
import { MyFooter } from '../components/modules/MyFooter';

const DATA_SOURCES = [
  { name: 'USGS Earthquake Hazards', url: 'https://earthquake.usgs.gov/fdsnws/event/1/', desc: 'Real-time global earthquake count' },
  { name: 'NASA NeoWs', url: 'https://api.nasa.gov/', desc: 'Near-Earth asteroid tracking' },
  { name: 'NASA DONKI', url: 'https://api.nasa.gov/', desc: 'Solar flare events (M & X class)' },
  { name: 'USGS Volcano Hazards', url: 'https://volcanoes.usgs.gov/hans-public/api/', desc: 'US volcanoes at elevated alert' },
  { name: 'NOAA GML', url: 'https://gml.noaa.gov/ccgg/trends/', desc: 'Daily atmospheric CO₂ readings (Mauna Loa)' },
  { name: 'CelesTrak', url: 'https://celestrak.org/', desc: 'Tracked space debris count' },
  { name: 'Bulletin of Atomic Scientists', url: 'https://thebulletin.org/doomsday-clock/', desc: 'The Doomsday Clock (hardcoded, updated annually)' },
];

const TECH_STACK = [
  { name: 'Next.js 16', url: 'https://nextjs.org' },
  { name: 'React 19', url: 'https://reactjs.org' },
  { name: 'TypeScript 6', url: 'https://www.typescriptlang.org' },
  { name: 'Tailwind CSS 4', url: 'https://tailwindcss.com' },
  { name: 'daisyUI 5', url: 'https://daisyui.com' },
  { name: 'Vercel (ISR)', url: 'https://vercel.com' },
];

export default function About() {
  return (
    <>
      <Head>
        <title>About — Doom-O-Meter</title>
        <meta name="description" content="About the Doom-O-Meter: a tongue-in-cheek tracker of real-world doom indicators." />
      </Head>

      <MyNavBar />

      <main className="mx-auto max-w-3xl px-6 py-16 animate-fade-up">
        {/* Breadcrumb */}
        <nav className="text-sm mb-8" style={{ color: 'rgba(255,255,255,0.3)' }}>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span className="mx-2">›</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>About</span>
        </nav>

        <h1 className="font-doom text-4xl font-bold mb-4" style={{ color: 'var(--doom-text)' }}>
          About
        </h1>

        <div className="space-y-6 text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
          <p>
            The <strong style={{ color: 'var(--doom-red)' }}>Doom-O-Meter</strong> is a tongue-in-cheek website 
            that aggregates real-world statistics from official scientific sources and maps them onto a completely 
            unscientific doom scale. Do not use this for actual emergency planning.
          </p>
          <p>
            It started as a way to explore interesting APIs and learn new technology. 
            This is V2 — a complete revamp with a much more dramatic aesthetic, updated data sources, 
            and a standalone architecture that requires no external database.
          </p>
          <p>
            Data is fetched every 30 minutes via <strong style={{ color: 'var(--doom-text)' }}>Vercel ISR</strong> (Incremental Static Regeneration) 
            — pages are pre-rendered and served from Vercel&apos;s global CDN, so you get instant 
            load times with fresh data, no database required.
          </p>
        </div>

        {/* Data Sources */}
        <section className="mt-12">
          <h2 className="font-doom text-xl font-bold mb-4" style={{ color: 'var(--doom-text)' }}>Data Sources</h2>
          <div className="space-y-3">
            {DATA_SOURCES.map(src => (
              <div key={src.name} className="glass p-4 flex items-start gap-3">
                <span style={{ color: 'var(--doom-amber)' }}>→</span>
                <div>
                  <Link
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:underline"
                    style={{ color: 'var(--doom-text)' }}
                  >
                    {src.name}
                  </Link>
                  <p className="text-sm mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{src.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mt-12">
          <h2 className="font-doom text-xl font-bold mb-4" style={{ color: 'var(--doom-text)' }}>Built With</h2>
          <div className="flex flex-wrap gap-2">
            {TECH_STACK.map(tech => (
              <Link
                key={tech.name}
                href={tech.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass px-3 py-1.5 text-sm rounded-full hover:border-white/20 transition-all"
                style={{ color: 'rgba(255,255,255,0.6)' }}
              >
                {tech.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Links */}
        <section className="mt-12">
          <h2 className="font-doom text-xl font-bold mb-4" style={{ color: 'var(--doom-text)' }}>Other Things</h2>
          <div className="flex gap-4">
            <Link href="https://bitwrangler.uk" target="_blank" rel="noopener noreferrer" className="glass px-4 py-2 text-sm rounded-lg transition-all hover:glow-amber" style={{ color: 'var(--doom-amber)' }}>
              BitWrangler.uk ↗
            </Link>
            <Link href="https://github.com/gpimblott" target="_blank" rel="noopener noreferrer" className="glass px-4 py-2 text-sm rounded-lg transition-all hover:glow-green" style={{ color: 'var(--doom-green)' }}>
              GitHub ↗
            </Link>
          </div>
        </section>
      </main>

      <MyFooter />
    </>
  );
}
