export function MyPageBanner() {
  return (
    <header className="relative overflow-hidden py-16 px-6 text-center">
      {/* Radial glow behind title */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          style={{
            width: '600px',
            height: '300px',
            background: 'radial-gradient(ellipse, rgba(255,45,85,0.12) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="relative z-10">
        <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl mb-4">
          Doom-O-Meter
        </h1>
        <p className="text-lg sm:text-xl font-light" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Doomed or not doomed — that is the question.
        </p>
        <p className="mt-2 text-sm" style={{ color: 'rgba(255,255,255,0.25)' }}>
          Tracking Earth&apos;s vital signs so you don&apos;t have to. Not very scientific.
        </p>
      </div>
    </header>
  );
}
