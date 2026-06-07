import Link from 'next/link';

export function MyNavBar() {
  return (
    <nav className="nav-glass sticky top-0 z-50 w-full">
      <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-doom text-sm font-bold tracking-widest uppercase" style={{ color: 'var(--doom-red)' }}>
          <span className="text-xl">☠️</span>
          <span>Doom-O-Meter</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Dashboard
          </Link>
          <Link href="/about" className="text-sm font-medium transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.5)' }}>
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}