import Link from 'next/link';

interface FooterProps {
  fetchedAt?: string;
}

export function MyFooter({ fetchedAt }: FooterProps) {
  const lastUpdated = fetchedAt
    ? new Date(fetchedAt).toLocaleString('en-GB', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
      })
    : null;

  return (
    <footer className="mt-20 border-t" style={{ borderColor: 'var(--doom-border)' }}>
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <Link
            href="https://bitwrangler.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="font-doom text-xs font-bold tracking-widest uppercase transition-opacity hover:opacity-100"
            style={{ color: 'rgba(255,255,255,0.4)' }}
          >
            ⚙ BitWrangler
          </Link>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Providing reliable tech since the 1990s
          </p>
        </div>

        <div className="flex flex-col items-center gap-1">
          {lastUpdated && (
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
              Data refreshed: {lastUpdated}
            </p>
          )}
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.15)' }}>
            Refreshes every 30 minutes · Not scientific · Do not use for actual doom preparation
          </p>
        </div>

        <div className="flex gap-4">
          <Link href="/about" className="text-xs transition-colors hover:text-white" style={{ color: 'rgba(255,255,255,0.3)' }}>
            About
          </Link>
          <Link
            href="https://github.com/gpimblott"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs transition-colors hover:text-white"
            style={{ color: 'rgba(255,255,255,0.3)' }}
          >
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}