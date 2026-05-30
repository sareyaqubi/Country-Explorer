export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--secondary-bg)]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary-accent)] to-[var(--neon-glow,var(--primary-accent))] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-lg font-bold text-[var(--text)]">World Explorer</span>
            </div>
            <p className="text-sm text-[var(--muted-text)]">
              Discover every country on Earth. Explore cultures, regions, and statistics from around the world.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/countries" className="text-sm text-[var(--muted-text)] hover:text-[var(--primary-accent)] transition-colors">All Countries</a></li>
              <li><a href="/favorites" className="text-sm text-[var(--muted-text)] hover:text-[var(--primary-accent)] transition-colors">Favorites</a></li>
              <li><a href="/compare" className="text-sm text-[var(--muted-text)] hover:text-[var(--primary-accent)] transition-colors">Compare</a></li>
              <li><a href="/dashboard" className="text-sm text-[var(--muted-text)] hover:text-[var(--primary-accent)] transition-colors">Dashboard</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[var(--text)] uppercase tracking-wider mb-4">Connect</h3>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--muted-text)] hover:text-[var(--primary-accent)] hover:border-[var(--primary-accent)] transition-all" aria-label="Twitter">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--muted-text)] hover:text-[var(--primary-accent)] hover:border-[var(--primary-accent)] transition-all" aria-label="GitHub">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] flex items-center justify-center text-[var(--muted-text)] hover:text-[var(--primary-accent)] hover:border-[var(--primary-accent)] transition-all" aria-label="Website">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-[var(--border)]">
          <p className="text-center text-sm text-[var(--muted-text)]">
            &copy; {new Date().getFullYear()} World Explorer. All rights reserved. Built with Next.js.
          </p>
        </div>
      </div>
    </footer>
  );
}
